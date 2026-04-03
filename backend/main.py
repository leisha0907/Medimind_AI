import asyncio
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict
from prisma import Prisma
import json
from auth import verify_password, get_password_hash, create_access_token, ACCESS_TOKEN_EXPIRE_MINUTES, timedelta

app = FastAPI(title="Antigravity HUD API")

# Enable CORS for the React Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

prisma = Prisma()

@app.on_event("startup")
async def startup():
    await prisma.connect()
    # Temporary auto-seeder for UI
    doctor = await prisma.user.find_first(where={"email": "dr.sarah@antigravity.health"})
    if not doctor:
        await prisma.user.create(data={
            "email": "dr.sarah@antigravity.health",
            "password": get_password_hash("antigravity"),
            "name": "Dr. Sarah",
            "role": "doctor"
        })
        # Seed patients
        p1 = await prisma.patient.create({"name": "Liam Henderson", "age": 45, "room": "ICU - Bed 4", "status": "critical"})
        p2 = await prisma.patient.create({"name": "Emma Wong", "age": 32, "room": "Cardiac - Room 204", "status": "normal"})
        p3 = await prisma.patient.create({"name": "Marcus Johnson", "age": 60, "room": "Neuro - Room 301", "status": "warning"})

@app.on_event("shutdown")
async def shutdown():
    await prisma.disconnect()

# Authentication Models
class LoginReq(BaseModel):
    email: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: LoginReq):
    user = await prisma.user.find_unique(where={"email": form_data.email})
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email, "role": user.role}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}


# API Models
class AppointmentCreate(BaseModel):
    patientId: str
    details: str
    time: str

@app.get("/patients")
async def get_patients():
    return await prisma.patient.find_many()

@app.post("/appointments")
async def create_appointment(data: AppointmentCreate):
    appt = await prisma.appointment.create(data={
        "patientId": data.patientId,
        "details": data.details,
        "time": data.time
    })
    
    # Broadcast to HUD
    await manager.broadcast(json.dumps({
        "type": "NEW_APPOINTMENT",
        "data": {
            "patientId": appt.patientId,
            "details": appt.details,
            "time": appt.time
        }
    }))
    
    return appt


class ChatQuery(BaseModel):
    query: str

@app.post("/api/chat")
async def ai_triage_chat(data: ChatQuery):
    query_lower = data.query.lower()
    reply = "I'm analyzing the telemetry data now. "
    
    if "liam" in query_lower:
        reply += "Liam Henderson's heart rate has been elevated. I recommend immediate rounds."
    elif "emma" in query_lower:
        reply += "Emma Wong is stable in Cardiac. Her vitals are within normal range."
    else:
        reply += "Based on current hospital heuristics, 3 patients require attention today. May I assist you with specific telemetry?"
        
    return {"reply": reply}

# WebSocket Connection Manager
class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        for connection in self.active_connections:
            try:
                await connection.send_text(message)
            except Exception:
                pass

manager = ConnectionManager()

@app.websocket("/ws/live-hud")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            # Random vital tick simulator (To show dynamic updates in UI)
            await asyncio.sleep(3)
            # Typically here we would listen for events from redis or rabbitmq
            # For this demo, we can just echo or send random ticks to connected clients
            pass
    except WebSocketDisconnect:
        manager.disconnect(websocket)


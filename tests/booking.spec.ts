import { test, expect } from '@playwright/test';

test.describe('Antigravity Medical Dashboard', () => {
  test('User Login and Appointment Booking Flow', async ({ page }) => {
    // 1. Visit the App
    await page.goto('/');

    // 2. Validate Login Modal overlaps the UI
    await expect(page.locator('text="Verify your identity to proceed"')).toBeVisible();

    // 3. Perform JWT Login Simulation (The backend isn't actively required here if we just mock the fetch or assume the backend is running)
    // Here we fill credentials
    await page.fill('input[placeholder="Official Email"]', 'dr.sarah@antigravity.health');
    await page.fill('input[placeholder="Security Key"]', 'antigravity');
    
    // We intercept the network request to mock a valid JWT login since we are just testing the frontend UI in this spec
    await page.route('http://localhost:8000/token', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ access_token: 'fake-jwt-token', token_type: 'bearer' })
      });
    });

    await page.click('button[data-testid="login-submit"]');

    // 4. Verify Dashboard Loads
    await expect(page.locator('text="Welcome back, Dr. Sarah. You have 3 critical patients today."')).toBeVisible();

    // 5. Open Booking Modal
    await page.click('button:has-text("New Appointment")');
    await expect(page.locator('text="Schedule Appointment"')).toBeVisible();

    // 6. Mock Booking Request
    await page.route('http://localhost:8000/appointments', async route => {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ id: '1', patientId: 'Emma Wong', details: 'Checkup', time: '2023-11-20T10:00' })
      });
    });

    // 7. Complete Booking Form
    await page.fill('input[placeholder="e.g. Emma Wong"]', 'Emma Wong');
    await page.fill('input[type="datetime-local"]', '2026-04-10T10:00');
    await page.fill('textarea[placeholder="Reason for visit..."]', 'Regular checkup with cardiology team.');
    await page.click('button:has-text("Confirm Booking")');

    // 8. Verify Modal closes and dashboard is visible again
    await expect(page.locator('text="Schedule Appointment"')).toBeHidden();
  });
});

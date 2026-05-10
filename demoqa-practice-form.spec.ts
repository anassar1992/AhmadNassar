// @ts-check
import { test, expect } from '@playwright/test';
import path from 'path';

test('fills and submits the demoqa practice form', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  await page.locator('#firstName').fill('Ahmad');
  await page.locator('#lastName').fill('Nassar');
  await page.locator('#userEmail').fill('ahmad@nassar.com');

  // Gender
  await page.locator('label[for="gender-radio-1"]').click();

  await page.locator('#userNumber').fill('0595118169');

  // Date of birth
  await page.locator('#dateOfBirthInput').click();
  await page.locator('.react-datepicker__month-select').selectOption('November');
  await page.locator('.react-datepicker__year-select').selectOption('1992');
  await page.getByLabel('Choose Sunday, November 29th, 1992').click();

  // Subject
  await page.locator('#subjectsInput').fill('Maths');
  await page.locator('.subjects-auto-complete__option', { hasText: 'Maths' }).click();

  // Hobby
  await page.locator('label[for="hobbies-checkbox-1"]').click();

  // Upload picture
  const imagePath = path.join(process.cwd(), 'test-data', 'sample-image.png');
  await page.locator('#uploadPicture').setInputFiles(imagePath);

  // Address
  await page.locator('#currentAddress').fill('Madama Main Street');

  // State and City
  await page.locator('#state').click();
  await page.getByText('NCR', { exact: true }).click();

  await page.locator('#city').click();
  await page.getByText('Delhi', { exact: true }).click();

  // Submit
  await page.locator('#submit').click();

  // Verify modal
  const modal = page.locator('.modal-content');
  await expect(modal.getByText('Thanks for submitting the form')).toBeVisible();

  await expect(modal.getByRole('cell', { name: 'Ahmad Nassar' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: 'ahmad@nassar.com' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: 'Male' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: '0595118169' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: '29 November,1992' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: 'Maths' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: 'Sports' })).toBeVisible();

  // Verify uploaded picture name
  await expect(modal.getByRole('cell', { name: 'sample-image.png' })).toBeVisible();

  await expect(modal.getByRole('cell', { name: 'Madama Main Street' })).toBeVisible();
  await expect(modal.getByRole('cell', { name: 'NCR Delhi' })).toBeVisible();
});
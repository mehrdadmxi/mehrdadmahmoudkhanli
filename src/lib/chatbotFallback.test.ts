import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePortfolioReply } from './chatbotFallback';

test('generatePortfolioReply returns Telegram bot portfolio on bot queries', () => {
  const reply = generatePortfolioReply('نمونه‌کارهای ربات تلگرام را معرفی کن');
  assert.match(reply, /Filesavebox_bot/);
  assert.match(reply, /Drhair_barberbot/);
  assert.match(reply, /botformweb\.pages\.dev/);
});

test('generatePortfolioReply returns n8n automation info on n8n queries', () => {
  const reply = generatePortfolioReply('اتوماسیون با n8n چه کمکی می‌کند؟');
  assert.match(reply, /CRM هوشمند/);
});

test('generatePortfolioReply returns XAUUSD/AurumAI info on market queries', () => {
  const reply = generatePortfolioReply('تحلیل طلا xauusd');
  assert.match(reply, /aurumai-73x\.pages\.dev/);
});

test('generatePortfolioReply returns project order steps without fixed pricing', () => {
  const reply = generatePortfolioReply('قیمت سفارش پروژه چقدر است؟');
  assert.match(reply, /09147960679/);
  assert.match(reply, /هیچ قیمت ثابتی/);
  assert.match(reply, /botformweb\.pages\.dev/);
});

test('generatePortfolioReply returns QuotePro invoice app on invoice queries', () => {
  const reply = generatePortfolioReply('نمونه کار صدور پیشفاکتور و فاکتور رسمی دارید؟');
  assert.match(reply, /quotepro\.ir/);
});

test('generatePortfolioReply returns Nerkhnama live gold price app on Iranian gold price queries', () => {
  const reply = generatePortfolioReply('نمونه کار نمایش لحظه‌ای قیمت طلا در بازار ایران دارید؟');
  assert.match(reply, /nerkhnama\.ai\.studio/);
  const byName = generatePortfolioReply('سایت nerkhnama چیست؟');
  assert.match(byName, /nerkhnama\.ai\.studio/);
});

test('generatePortfolioReply returns MediTime app on medication reminder queries', () => {
  const reply = generatePortfolioReply('نمونه کار اپلیکیشن یادآوری دارو دارید؟');
  assert.match(reply, /meditime\.nova-73c9a2\.workers\.dev/);
  const byName = generatePortfolioReply('اپلیکیشن meditime چیست؟');
  assert.match(byName, /آلارم تمام‌صفحه/);
});

test('generatePortfolioReply returns Urmia AI on unlimited AI queries', () => {
  const reply = generatePortfolioReply('هوش مصنوعی اختصاصی و نامحدود دارید؟');
  assert.match(reply, /urmia-ai\.pages\.dev/);
});

test('generatePortfolioReply returns DigiVCard on digital business card queries', () => {
  const reply = generatePortfolioReply('نمونه کار کارت ویزیت الکترونیکی و QR Code دارید؟');
  assert.match(reply, /digivcard\.mahmudkhanlimehrdad\.workers\.dev/);
  assert.match(reply, /فاصله و دسته‌بندی/);
});

test('generatePortfolioReply returns WindowsWeb on web desktop queries', () => {
  const reply = generatePortfolioReply('ویندوز وب اختصاصی چیست؟');
  assert.match(reply, /windowsweb\.ir/);
  assert.match(reply, /۹۸، ۷، ۱۰ و ۱۱/);
});


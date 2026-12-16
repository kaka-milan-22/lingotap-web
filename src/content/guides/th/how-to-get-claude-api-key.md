---
title: "วิธีสร้าง Claude API Key สำหรับ LingoTap"
description: "สร้างคีย์ Anthropic ใน workspace ที่ต้องการ ตรวจสอบค่าใช้บริการ แล้วลองแปลด้วย Claude บน Chrome"
published: "2026-12-16"
updated: "2026-12-16"
category: "tutorials"
related: ["how-to-get-openai-api-key", "how-to-configure-ai-providers"]
---

แปลในเครื่องฟรี ส่วน Cloud AI (BYOK) ใช้ API Key ของคุณเองและอาจมีค่าบริการ

สร้างคีย์ Anthropic ใน workspace ที่ต้องการ ตรวจสอบค่าใช้บริการ แล้วลองแปลด้วย Claude บน Chrome

## สร้างคีย์

Claude.ai ใช้สำหรับแชต ส่วน Claude Console ใช้จัดการสิทธิ์นักพัฒนา workspace และค่า API

1. เข้าสู่ระบบหรือสมัครที่ <a href="https://platform.claude.com/" rel="noopener noreferrer">Claude Console</a> หากไม่มีสิทธิ์สร้างคีย์ให้ติดต่อผู้ดูแล
2. เปิด API keys เลือก Create key หากมีตัวเลือกให้ดำเนินการด้วย API Key ตั้งชื่อและกำหนดวันหมดอายุ
3. เลือกบัญชีที่เชื่อมไว้และจำกัดคีย์ให้ใช้กับ workspace ที่ต้องการ
4. คัดลอกคีย์ก่อนปิดหน้าต่าง เก็บในตัวจัดการรหัสผ่าน หากทำหายให้สร้างคีย์ใหม่

## การเรียกเก็บเงิน

LingoTap ใช้ได้ฟรี ไม่ขายคีย์และไม่รับประกันเครดิตฟรี ค่า API คิดแยกจากการแชต Claude Pro ไม่รวมเครดิต API ผู้ใช้ Max ที่มีสิทธิ์อาจเชื่อมองค์กรใน Console และขอรับเครดิต API รายเดือน ตรวจสอบยอดก่อนแปล

<a href="https://platform.claude.com/settings/billing" rel="noopener noreferrer">Claude Console</a> · <a href="https://claude.com/pricing" rel="noopener noreferrer">Claude · Billing</a> · <a href="https://support.claude.com/en/articles/17154008-monthly-api-credits-for-max-and-team-plans" rel="noopener noreferrer">Claude Max</a> · <a href="https://platform.claude.com/docs/en/get-api-key" rel="noopener noreferrer">Claude API</a>

## ตั้งค่า LingoTap

1. เปิดการตั้งค่าจากแถบเครื่องมือ Chrome เลือก Claude (Anthropic) วางคีย์ในช่อง API Key
2. กดโหลดโมเดล อนุญาตโฮสต์ API แล้วเลือกโมเดลสร้างข้อความ หลีกเลี่ยงโมเดลเสียงและ embedding
3. กดทดสอบการแปล ระบบจะส่งข้อความตัวอย่างซึ่งอาจมีค่าใช้จ่าย เมื่อเห็นคำแปลให้กดบันทึกแล้วรีเฟรชแท็บที่ต้องการอ่าน

---
title: "วิธีสร้าง OpenAI API Key เพื่อแปลภาษาด้วย LingoTap"
description: "สร้าง API Key ในโปรเจกต์ กำหนดสิทธิ์ และทดสอบโมเดลสร้างข้อความของ OpenAI ในส่วนขยาย Chrome"
published: "2026-12-16"
updated: "2026-12-16"
category: "tutorials"
related: ["how-to-get-claude-api-key", "how-to-configure-ai-providers"]
---

แปลในเครื่องฟรี ส่วน Cloud AI (BYOK) ใช้ API Key ของคุณเองและอาจมีค่าบริการ

สร้าง API Key ในโปรเจกต์ กำหนดสิทธิ์ และทดสอบโมเดลสร้างข้อความของ OpenAI ในส่วนขยาย Chrome

## สร้างคีย์

API Key ระบุว่าคำขอมาจากโปรเจกต์ใด ต้องมีบัญชี Platform และสิทธิ์สร้างคีย์ในโปรเจกต์ที่รับค่าใช้จ่าย

1. เข้าสู่ <a href="https://platform.openai.com/" rel="noopener noreferrer">OpenAI Platform</a> เลือกโปรเจกต์ หากหาไม่พบให้ขอสิทธิ์จากเจ้าของ
2. เปิด API Keys เลือก Create new secret key แล้วตั้งชื่อที่จำได้
3. ยืนยันโปรเจกต์ หากใช้ Restricted ให้อนุญาตการดูรายการโมเดลและ endpoint ที่ใช้สร้างข้อความ เช่น Chat Completions หรือ Responses
4. คัดลอกคีย์ขณะที่ยังเห็นค่าเต็ม เก็บในตัวจัดการรหัสผ่าน หากทำหายให้สร้างใหม่

## การเรียกเก็บเงิน

ส่วนขยายใช้ได้ฟรี ไม่ขายคีย์และไม่รับประกันเครดิตฟรี OpenAI Platform คิดค่า API สำหรับข้อความที่ส่งและคำตอบของโมเดลแยกจาก ChatGPT Plus หรือ Pro ตรวจราคาโมเดล ยอดใช้งานของโปรเจกต์ และยอดคงเหลือก่อนเริ่ม

<a href="https://platform.openai.com/settings/organization/billing/overview" rel="noopener noreferrer">OpenAI · Billing</a> · <a href="https://platform.openai.com/usage" rel="noopener noreferrer">Usage</a> · <a href="https://developers.openai.com/api/docs/pricing" rel="noopener noreferrer">OpenAI API</a>

## ตั้งค่า LingoTap

1. เปิดการตั้งค่าส่วนขยายจากแถบเครื่องมือ Chrome เลือก OpenAI วางคีย์ในช่อง API Key
2. กดโหลดโมเดล อนุญาตให้ Chrome เข้าถึงโฮสต์ API ที่แสดง เลือกโมเดลสร้างข้อความที่ใช้ได้ โมเดลเสียงและ embedding แปลตัวอย่างไม่ได้
3. กดทดสอบการแปลเพื่อส่งประโยคตัวอย่างซึ่งอาจมีค่าใช้จ่าย เมื่อได้คำแปลแล้วให้กดบันทึกและรีเฟรชแท็บที่จะใช้

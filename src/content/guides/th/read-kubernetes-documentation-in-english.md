---
title: "ฝึกอ่านเอกสาร Kubernetes จากการเปลี่ยนสถานะ"
description: "แยก resource ผู้ดำเนินการ และสถานะที่สังเกตได้ในเอกสาร Deployment เพื่ออ่านศัพท์เทคนิคได้แม่นขึ้น"
published: "2026-12-16"
updated: "2026-12-16"
category: "developer"
related: ["learn-english-reading-technical-documentation", "english-vocabulary-for-devops-engineers", "learn-english-vocabulary-in-context"]
---

แยก resource ผู้ดำเนินการ และสถานะที่สังเกตได้ในเอกสาร Deployment เพื่ออ่านศัพท์เทคนิคได้แม่นขึ้น

## เริ่มจากภาพรวม Deployment

เปิดเอกสารส่วนการอัปเดต Pod template แล้วจดสามช่อง ได้แก่ สิ่งที่ผู้ใช้เปลี่ยน สิ่งที่ controller ทำ และผลที่เกิดกับ Pod คงชื่อ API และ field ภาษาอังกฤษไว้เพื่อค้นต่อ

<a href="https://kubernetes.io/docs/concepts/workloads/controllers/deployment/" rel="noopener noreferrer">Kubernetes Deployments</a>

## แยกเป้าหมายจากสิ่งที่พบ

“The Deployment requests three replicas, but only two Pods are available.” requests คือจำนวนที่ต้องการ ส่วน are available คือจำนวนที่พร้อมใช้งาน ประโยคนี้ยังไม่บอกสาเหตุหรือยืนยันว่า Pod ถูกลบ ลองแปลง YAML เป็น JSON แล้วจับคู่ตัวเลขกับคำกริยาทั้งสอง

<a href="https://tools.kakacn.com/yaml-to-json-converter" rel="noopener noreferrer" data-event="related_project_click" data-position="article">IT Tools · YAML to JSON</a>

```yaml
spec:
  replicas: 3
status:
  availableReplicas: 2
```

## หาคำนามที่สรรพนามอ้างถึง

ใน “The controller creates a new ReplicaSet and scales it up” ลองแทน it ด้วย the new ReplicaSet วาดลูกศรเทียบ roll out กับ roll back แล้วสรุปสิ่งที่ตรวจได้จากภาพ เช่น “Both ReplicaSets belong to the same Deployment.” ฝึกจากเอกสารได้โดยไม่เปลี่ยนคลัสเตอร์

อ่านต่อ [อ่านคู่มือเทคนิคภาษาอังกฤษให้เข้าใจเงื่อนไข](../learn-english-reading-technical-documentation/)

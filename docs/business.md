# Business Context

## Product

**KRAYTEX** — industrial computer vision systems. A small, focused team building practical automation solutions for businesses that need to count, detect, and track objects in their physical processes.

Core value: replace manual, error-prone observation with a camera + custom-trained model that runs 24/7, never misses a unit, and feeds results directly into existing business systems.

## How we work (real implementation pipeline)

1. **Film** — customer records 3–10 minutes of their process with an existing IP camera (same position/lighting as production)
2. **Extract frames** — we pull 300–500 diverse frames from the footage using OpenCV
3. **Annotate** — frames uploaded to Roboflow; SAM3 auto-labels objects in hours; we review and correct edge cases
4. **Train** — YOLOv8n model trained on Google Colab GPU (~100 epochs, ~30 min); output is a `.pt` weights file
5. **Deploy** — weights deployed on-premise; OpenCV processes the live camera feed frame-by-frame; results go to ERP/dashboard via API

Turnaround: **2–5 days from first footage to working detector**.

## Real use case (completed pilot)

**Tulip counting on conveyor belts** — agricultural production line with IP cameras before and after a trimming stage. System counts each flower per color class, calculates trim yield (before − after delta), and pushes counts to 1C ERP. Runs continuously, resets at midnight.

## Six capabilities we offer

| #   | Capability                  | Business problem solved                                               |
| --- | --------------------------- | --------------------------------------------------------------------- |
| 01  | Defect & anomaly detection  | Replace manual QA sampling with 100% automated coverage               |
| 02  | Automated visual inspection | Score every unit against an objective standard every shift            |
| 03  | Object & asset tracking     | Follow products, parts, or vehicles through a facility in real time   |
| 04  | Process monitoring          | Measure throughput, cycle time, and dwell from existing cameras       |
| 05  | OCR & label verification    | Read lot codes and serials at speed; catch mismatches before shipment |
| 06  | Safety & PPE compliance     | Detect missing equipment and restricted-zone breaches automatically   |

## Industries we can automate

- **Agriculture & Food** — produce counting/grading, yield estimation, contaminant detection
- **Manufacturing** — production line counting, assembly verification, defect detection
- **Logistics & Warehousing** — parcel/pallet counting, damage assessment, dock throughput
- **Construction & Safety** — PPE compliance, zone monitoring, equipment tracking
- **Retail & Inventory** — shelf stock, queue estimation, people counting
- **Pharmaceuticals** — fill-level inspection, label verification, particulate detection

## Tech stack

| Layer             | Tool                               |
| ----------------- | ---------------------------------- |
| Language          | Python 3.12                        |
| Detection model   | YOLOv8n (Ultralytics)              |
| Object tracking   | ByteTrack (built into Ultralytics) |
| Frame annotation  | Roboflow + SAM3 auto-labeling      |
| Model training    | Google Colab (GPU)                 |
| Inference / video | OpenCV + YOLO .pt weights          |
| Backend API       | FastAPI                            |
| Data storage      | PostgreSQL + Redis                 |
| Deployment        | Docker Compose, on-premise         |

## Positioning

Small company, early stage. The pitch is **speed and practicality**: we can go from a customer's camera footage to a deployed, integrated solution within a week. No big-company overhead, no months-long engagements. We show what's possible fast, then iterate.

## Contact

- Name: Anatoli Krautsou
- Email: tolyakravtsov@kraytex.com
- Phone: +48 500 613 730 · Warsaw
- Legal entity: KRAYTEX VISION SYSTEMS AG · Warsaw

# Windfall Python Services

AI/ML services for document processing and rules engine.

## Structure

```
python-services/
├── services/
│   ├── ocr/                 # OCR for receipts, boarding passes
│   ├── nlp/                 # NLP for email parsing and classification
│   ├── rules_engine/        # Deterministic benefit eligibility rules
│   └── document_assembly/   # Document collection and organization
├── models/                  # ML model files
├── tests/
├── requirements.txt
└── main.py
```

## Getting Started

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run services
python main.py
```

## Services

### OCR Service
- Extract data from receipts
- Parse boarding passes and itineraries
- Read purchase confirmations

### NLP Service
- Classify email content
- Extract key information (dates, amounts, locations)
- Detect events (delays, damages, etc.)

### Rules Engine
- Map card BIN to issuer and benefit plan
- Check eligibility based on event type
- Validate time windows and caps
- Identify required documents

### Document Assembly
- Collect all required evidence
- Organize for submission
- Generate necessary affidavits

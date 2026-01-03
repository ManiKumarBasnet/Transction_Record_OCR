# Transaction Recorder - Setup Guide

## 📱 Complete Transaction Recording System for Bhutan

This system allows you to:
- 📸 Scan bank receipts from your phone camera
- 🤖 Auto-extract ALL transaction details using AI
- 💾 Save locally on your device
- ☁️ Auto-sync to Google Sheets
- 📊 Export to Excel anytime

---

## 🚀 Quick Start (3 Steps)

### Step 1: Open the HTML File on Your Phone
1. Download `transaction_recorder_final.html` to your phone
2. Open it in your mobile browser (Chrome/Safari recommended)
3. Bookmark it for easy access

### Step 2: Set Up Google Sheets (One-time setup)
1. Create a new Google Sheet (or use existing one)
2. Go to **Extensions > Apps Script**
3. Delete any existing code
4. Copy and paste the entire code from `GoogleAppsScript.js`
5. Click **💾 Save** (give it a name like "Transaction Recorder")
6. Click **Deploy > New deployment**
7. Settings:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Click **Deploy**
9. **Copy the Web App URL** (looks like: `https://script.google.com/macros/s/...`)

### Step 3: Connect to Your Sheet
1. In the Transaction Recorder app, paste your Web App URL
2. Click **Save Connection**
3. You're done! ✅

---

## 📸 How to Use

### Recording a Transaction:

1. **Capture Receipt**
   - Click the camera icon
   - Take photo of bank receipt OR upload existing screenshot
   - Supports both BoB and BNB formats

2. **AI Auto-Fill** (2-3 seconds)
   - ✅ Bank name detected
   - ✅ Amount extracted
   - ✅ Journal/RRNO number
   - ✅ Payer name & account
   - ✅ Receiver name & account
   - ✅ Date (DD/MM/YYYY format)
   - ✅ Time
   
3. **Verify & Complete**
   - Check auto-filled details (green border = auto-filled)
   - Add payment remarks/purpose
   - Select category (optional)

4. **Save**
   - Click "Save & Sync"
   - ✅ Saves to your phone
   - ✅ Auto-syncs to Google Sheet
   - Done!

---

## 🎯 What Gets Auto-Detected

From this receipt:
```
Fund Transfer to BoB Successful
Amount: Nu. 506.00
Jrnl. No: 2464412
From Account: 20XXXXXX37
To Account: 10XXXXXX64
Date: 02 Jan 2026
Time: 08:16:03 PM
```

The system auto-fills:
- **Bank**: Bank of Bhutan ✅
- **Amount**: 506.00 ✅
- **Journal No**: 2464412 ✅
- **Payer Account**: 20XXXXXX37 ✅
- **Receiver Account**: 10XXXXXX64 ✅
- **Date**: 02/01/2026 (DD/MM/YYYY) ✅
- **Time**: 20:16 (24-hour) ✅

You just add:
- Payer name (if not auto-filled)
- Receiver name (if not auto-filled)
- Payment remarks

---

## 📊 Google Sheet Format

Your Google Sheet will have these columns:

| Date | Time | Bank | Journal/RRNO | Payer Name | Payer Account | Receiver Name | Receiver Account | Amount | Remarks | Category | Recorded On |
|------|------|------|--------------|------------|---------------|---------------|------------------|--------|---------|----------|-------------|
| 02/01/2026 | 20:16 | Bank of Bhutan | 2464412 | Tashi Phuntsho | 20XXXXXX37 | Mr. Chirag Sharma | 10XXXXXX64 | 506.00 | Equipment purchase | Supplies | 03/01/2026 09:30 |

---

## 💡 Pro Tips

### For Best Results:
- ✅ Take clear, well-lit photos
- ✅ Capture the entire receipt in frame
- ✅ Avoid shadows and glare
- ✅ Hold phone steady when capturing

### Offline Usage:
- Works offline! Transactions save locally
- Sync to Google Sheets when you have internet
- Click "Sync All to Sheets" to sync pending transactions

### Data Management:
- All data stored on your phone (private)
- Export to Excel anytime for backup
- Clear All button to remove all records

---

## 🏦 Supported Banks

| Bank | Detection Keywords | Status |
|------|-------------------|--------|
| Bank of Bhutan | BoB, mBOB, MBOB | ✅ Full support |
| Bhutan National Bank | BNB | ✅ Full support |
| Druk PNB Bank | Druk PNB | ✅ Supported |
| T Bank | T Bank | ✅ Supported |
| Others | - | ✅ Manual entry |

---

## 🔧 Troubleshooting

### "Auto-scan failed"
- AI couldn't read the receipt clearly
- Enter details manually (all fields still work)
- Try retaking photo with better lighting

### "Please connect to Google Sheets first"
- You haven't set up the Google Apps Script yet
- Follow Step 2 in Quick Start
- Paste your Web App URL in the app

### "Transaction saved locally"
- No internet connection OR not connected to Sheets
- Data is safe on your phone
- Will sync when connected

### Date showing wrong format
- System uses DD/MM/YYYY (Bhutan standard)
- 02/01/2026 = 2nd January 2026
- Not 1st February!

---

## 📱 Mobile Tips

### Add to Home Screen (iOS):
1. Open Safari
2. Tap Share button
3. "Add to Home Screen"
4. Now it works like an app!

### Add to Home Screen (Android):
1. Open Chrome
2. Menu (⋮) > "Add to Home screen"
3. Access instantly from home screen

---

## 🔒 Privacy & Security

- ✅ All data stored locally on your device
- ✅ Google Sheets is YOUR sheet (not shared)
- ✅ No data sent to external servers (except your Google Sheet)
- ✅ Images processed in-browser (not uploaded)
- ✅ You control everything

---

## 📦 What's Included

1. **transaction_recorder_final.html** - Main app (open this on phone)
2. **GoogleAppsScript.js** - Backend code for Google Sheets
3. **SETUP_GUIDE.md** - This file

---

## ⚡ Features Summary

### AI-Powered:
- Automatic bank detection
- Smart field extraction
- Date/time parsing
- Account number recognition

### Mobile-First:
- Camera integration
- Touch-friendly interface
- Works offline
- Add to home screen

### Data Management:
- Local storage (private)
- Auto-sync to Google Sheets
- Excel export
- Transaction history

### Smart UI:
- Green borders show auto-filled fields
- Sync status indicators
- Running totals
- Category filtering

---

## 🎓 Example Workflow

**Morning at DRIVE Centre:**

1. 📸 You receive supplier payment receipt via WhatsApp
2. 🖼️ Screenshot the receipt
3. 📱 Open Transaction Recorder app
4. ⬆️ Upload the screenshot
5. ⏱️ Wait 3 seconds - all fields auto-filled!
6. ✏️ Add supplier name: "Norbu Traders"
7. 💬 Remarks: "LoRa sensor modules for Sui blockchain project"
8. 📂 Category: "Equipment"
9. 💾 Click "Save & Sync"
10. ✅ Done! Available in Google Sheet instantly

**Later:**
- Boss asks for monthly expenses → Open Google Sheet
- Need to submit report → Export to Excel
- Audit requires receipts → All photos saved locally

---

## 🆘 Support

For issues or questions:
1. Check Troubleshooting section above
2. Verify Google Apps Script deployment
3. Test with a simple transaction first
4. Make sure dates show as DD/MM/YYYY

---

## ✨ Future Enhancements

Possible additions:
- Multiple user support
- Receipt photo storage in Drive
- Monthly/yearly reports
- Budget tracking
- Expense categories analysis
- Multi-currency support

---

**Built for DRIVE Centre, DHI InnoTech, Bhutan** 🇧🇹

Made to simplify financial record-keeping for IoT and AI projects!

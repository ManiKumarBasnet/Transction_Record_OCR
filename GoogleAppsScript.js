// Google Apps Script Code
// Deploy this as a Web App to enable Google Sheets auto-sync
// 
// SETUP INSTRUCTIONS:
// 1. Open your Google Sheet
// 2. Go to Extensions > Apps Script
// 3. Delete any existing code and paste this entire script
// 4. Click "Deploy" > "New deployment"
// 5. Select type: "Web app"
// 6. Execute as: "Me"
// 7. Who has access: "Anyone"
// 8. Click "Deploy"
// 9. Copy the Web App URL and paste it in the HTML file

function doPost(e) {
  try {
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Get the active spreadsheet
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    
    // Get or create the "Transactions" sheet
    let sheet = ss.getSheetByName('Transactions');
    if (!sheet) {
      sheet = ss.insertSheet('Transactions');
      
      // Add headers
      const headers = [
        'Date (DD/MM/YYYY)',
        'Time',
        'Bank',
        'Journal/RRNO',
        'Payer Name',
        'Payer Account',
        'Receiver Name',
        'Receiver Account',
        'Amount (Nu.)',
        'Remarks',
        'Category',
        'Recorded On'
      ];
      
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
      sheet.getRange(1, 1, 1, headers.length).setBackground('#4285f4');
      sheet.getRange(1, 1, 1, headers.length).setFontColor('#ffffff');
      sheet.setFrozenRows(1);
      
      // Auto-resize columns
      for (let i = 1; i <= headers.length; i++) {
        sheet.autoResizeColumn(i);
      }
    }
    
    // Prepare the row data
    const rowData = [
      data.dateFormatted,
      data.time || '',
      data.bank,
      data.journalNo,
      data.payerName,
      data.payerAccount || '',
      data.receiverName,
      data.receiverAccount || '',
      data.amount,
      data.remarks,
      data.category || '',
      new Date().toLocaleString('en-GB', { timeZone: 'Asia/Thimphu' })
    ];
    
    // Append the row
    sheet.appendRow(rowData);
    
    // Format the amount column as currency
    const lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 9).setNumberFormat('#,##0.00');
    
    // Return success
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: true, 
        message: 'Transaction saved to Google Sheets',
        row: lastRow
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error
    return ContentService
      .createTextOutput(JSON.stringify({ 
        success: false, 
        error: error.toString() 
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle GET requests (for testing)
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ 
      status: 'Google Sheets Transaction Recorder API is running',
      message: 'Use POST method to submit transactions'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

// Optional: Function to get all transactions (for sync)
function getAllTransactions() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Transactions');
  
  if (!sheet) {
    return { success: false, message: 'No transactions found' };
  }
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);
  
  const transactions = rows.map(row => {
    let obj = {};
    headers.forEach((header, index) => {
      obj[header] = row[index];
    });
    return obj;
  });
  
  return { success: true, transactions: transactions };
}

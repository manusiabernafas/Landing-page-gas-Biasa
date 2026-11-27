/**
 * Backend Google Apps Script (Code.gs)
 * Menghandle penyajian halaman HTML Landing Page Modern Bento Grid
 * serta pemrosesan form pendaftaran / kontak secara real-time.
 */

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Nexus Studio — Modern Bento Grid')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Fungsi backend untuk menerima data form dari halaman depan
 */
function simpanPesan(data) {
  try {
    // Opsional: Aktifkan baris di bawah untuk menyimpan otomatis ke Google Sheets
    // const ss = SpreadsheetApp.openById('ID_SPREADSHEET_ANDA');
    // ss.getActiveSheet().appendRow([new Date(), data.nama, data.email, data.layanan, data.pesan]);
    
    Logger.log('Lead Baru Diterima: ' + JSON.stringify(data));
    return {
      status: 'sukses',
      pesan: 'Halo ' + data.nama + ', permintaan Anda telah berhasil terkirim!'
    };
  } catch (err) {
    return {
      status: 'gagal',
      pesan: 'Gagal memproses: ' + err.toString()
    };
  }
}

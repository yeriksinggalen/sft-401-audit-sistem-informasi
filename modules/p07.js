const data = [['A01', 1, 1, 'Cocok'], ['A02', 1, 0, 'Tidak ada catatan'], ['A03', 1, 2, 'Tidak dinilai'], ['A04', 1, 1, 'Berubah'], ['A05', 1, 1, 'Cocok']];
export default {
  id: '07',
  title: 'Pengendalian Aplikasi dan Integritas Data',
  focus: 'Bandingkan jumlah catatan, identitas unik, lalu nilai. Semua ID dan transaksi berikut merupakan data pelatihan sintetis.',
  source: { label: 'GAO | Migrasi rekam medis VA', url: 'https://www.gao.gov/products/gao-22-103718', fact: 'GAO menemukan tantangan kualitas data yang dimigrasikan, termasuk kelengkapan dan akurasi. Tabel latihan bukan data rekam medis VA.' },
  controls: [{ id: 'depth', label: 'Cakupan pemeriksaan', type: 'select', value: 'count', options: [{ value: 'count', label: 'Jumlah total' }, { value: 'ids', label: 'Jumlah dan ID unik' }, { value: 'values', label: 'Jumlah, ID unik, dan nilai' }] }],
  evaluate(state) {
    const mode = state.depth ?? 'count';
    const compareIDs = mode === 'ids' || mode === 'values';
    const compareValues = mode === 'values';
    const rows = data.map(([id, source, target, value]) => {
      const outcome = !compareIDs ? 'Belum diuji per ID' : target < source ? 'Catatan hilang' : target > source ? 'Catatan ganda' : !compareValues ? 'Nilai belum diuji' : value === 'Berubah' ? 'Nilai berubah' : 'Cocok';
      return [id, compareIDs ? String(source) : 'Tidak diperiksa', compareIDs ? String(target) : 'Tidak diperiksa', compareValues ? value : 'Tidak diperiksa', outcome];
    });
    const categories = ['Catatan hilang', 'Catatan ganda', 'Nilai berubah'];
    const counts = categories.map(status => rows.filter(row => row[4] === status).length);
    const allFound = counts.reduce((sum, n) => sum + n, 0);
    const src = data.reduce((sum, row) => sum + row[1], 0);
    const dest = data.reduce((sum, row) => sum + row[2], 0);
    return {
      chartTitle: 'Pengecualian yang terlihat pada cakupan uji ini',
      metrics: [{ label: 'Jumlah di sumber', value: String(src) }, { label: 'Jumlah di tujuan', value: String(dest) }, { label: 'Pengecualian terdeteksi', value: String(allFound) }],
      bars: categories.map((label, i) => ({ label, value: counts[i], max: data.length, tone: counts[i] ? 'warning' : 'accent' })),
      table: { headers: ['ID sintetis', 'Di sumber', 'Di tujuan', 'Perbandingan nilai', 'Simpulan uji'], rows },
      guidance: !compareIDs ? 'Total sumber dan tujuan sama, tetapi uji jumlah saja tidak membuktikan integritas per catatan. Lanjutkan dengan pencocokan identitas unik.' : !compareValues ? 'Catatan hilang dan ganda ditemukan. Nilai pada ID yang cocok masih belum diuji.' : 'Pencocokan nilai mengungkap perubahan yang tidak terlihat pada total maupun ID. Telusuri pengecualian sebelum menyatakan migrasi lengkap dan akurat.'
    };
  }
};

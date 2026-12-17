const changes = [
  { id: 'R-01', category: 'Reguler', approval: 10 * 60, deployment: 11 * 60 },
  { id: 'R-02', category: 'Reguler', approval: 15 * 60, deployment: 14 * 60 + 20 },
  { id: 'R-03', category: 'Reguler', approval: null, deployment: 16 * 60 },
  { id: 'D-01', category: 'Darurat', approval: null, deployment: 9 * 60, review: 9 * 60 + 18 * 60 },
  { id: 'D-02', category: 'Darurat', approval: null, deployment: 9 * 60 + 30, review: null }
];
const time = minutes => minutes == null ? 'Tidak ada bukti' :
  `H+${Math.floor(minutes / 1440)} ${String(Math.floor(minutes % 1440 / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
const categories = ['Sesuai kriteria', 'Tidak sesuai', 'Bukti belum cukup'];
export default {
  id: '06',
  title: 'Pengendalian Umum TI (ITGC)',
  focus: 'Cocokkan cap waktu persetujuan, rilis, dan reviu darurat. Semua tiket, cap waktu, dan batas pemeriksaan adalah data latihan sintetis.',
  source: { label: 'GAO | Pengendalian sistem informasi IRS', url: 'https://www.gao.gov/products/gao-24-107185', fact: 'Audit GAO mengidentifikasi kelemahan pengendalian pada keamanan, akses, dan konfigurasi sistem IRS. Tiket, jalur darurat, dan ambang simulasi bukan data atau kebijakan IRS.' },
  controls: [
    { id: 'policy', label: 'Kebijakan persetujuan', type: 'select', value: 'emergency', options: [{ value: 'strict', label: 'Semua rilis perlu persetujuan sebelumnya' }, { value: 'emergency', label: 'Jalur darurat: reviu pascarilis diizinkan' }] },
    { id: 'limit', label: 'Batas reviu darurat (jam)', type: 'select', value: '24', options: [12, 24, 48].map(n => ({value: String(n), label: `${n} jam`})) }
  ],
  evaluate(state) {
    const emergency = (state.policy ?? 'emergency') === 'emergency';
    const limit = Number(state.limit ?? '24');
    const decisions = changes.map(item => {
      if (item.approval != null && item.approval < item.deployment) return [0, 'Disetujui sebelum rilis'];
      if (item.category !== 'Darurat' || !emergency) return item.approval == null
        ? [2, 'Bukti persetujuan tidak ada']
        : [1, 'Persetujuan menyusul rilis'];
      if (item.review == null) return [2, 'Bukti reviu darurat tidak ada'];
      const lag = (item.review - item.deployment) / 60;
      return lag >= 0 && lag <= limit ? [0, `Reviu tercatat ${lag} jam setelah rilis`] : [1, `Reviu ${lag} jam melewati batas ${limit} jam`];
    });
    const counts = categories.map((_, i) => decisions.filter(row => row[0] === i).length);
    return {
      chartTitle: 'Hasil rekonsiliasi lima rilis sintetis',
      metrics: categories.map((label, i) => ({label, value: String(counts[i])})),
      bars: categories.map((label, i) => ({label, value: counts[i], max: changes.length, tone: i === 0 ? 'accent' : 'warning'})),
      table: { headers: ['Tiket latihan', 'Jalur', 'Persetujuan', 'Rilis', 'Reviu darurat', 'Simpulan uji'],
        rows: changes.map((item, i) => [item.id, item.category, time(item.approval), time(item.deployment), item.category === 'Darurat' ? time(item.review) : 'Tidak berlaku', decisions[i][1]]) },
      guidance: emergency
        ? `Reviu darurat harus tercatat dalam ${limit} jam; status darurat saja tidak cukup. Telusuri tiket yang tidak memiliki bukti sebelum menyimpulkan kontrol berjalan.`
        : 'Batas reviu darurat tidak berlaku ketika semua rilis harus disetujui sebelumnya. Bedakan persetujuan yang terlambat dari persetujuan yang belum dapat dibuktikan.'
    };
  }
};

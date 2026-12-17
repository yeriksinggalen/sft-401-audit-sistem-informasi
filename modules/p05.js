const packages = [
  ['form', 'Validasi formulir', 4, 'Tinggi'],
  ['reconcile', 'Rekonsiliasi kiriman', 5, 'Tinggi'],
  ['approval', 'Jejak persetujuan', 3, 'Sedang'],
  ['guides', 'Panduan petugas', 2, 'Rendah']
];
const checked = value => value === true || value === 'true' || value === 1 || value === '1';
export default {
  id: '05',
  title: 'Perencanaan Audit Sistem Informasi',
  focus: 'Susun program uji kesiapan dalam batas waktu. Jam dan kegiatan berikut merupakan data pelatihan sintetis.',
  source: { label: 'GAO | Kesiapan Sensus 2020', url: 'https://www.gao.gov/products/gao-20-368r', fact: 'GAO mengidentifikasi risiko keterlambatan jadwal pengujian sistem TI untuk lima paket operasi Sensus 2020. Kegiatan dan jam simulasi bukan data GAO.' },
  controls: [
    { id: 'hours', label: 'Anggaran waktu (jam)', type: 'range', value: 9, min: 6, max: 14, step: 1 },
    ...packages.map(([id, label, hours], i) => ({ id, label: `${label} (${hours} jam)`, type: 'checkbox', value: i < 2 }))
  ],
  evaluate(state) {
    const budget = Number(state.hours ?? 9);
    const active = packages.filter(([id], i) => checked(state[id] ?? (i < 2)));
    const total = active.reduce((sum, row) => sum + row[2], 0);
    const missing = packages.filter(row => row[3] === 'Tinggi' && !active.includes(row));
    return {
      chartTitle: 'Jam yang direncanakan dibanding anggaran',
      metrics: [{ label: 'Prosedur dipilih', value: String(active.length) }, { label: 'Sisa anggaran', value: `${budget - total} jam` }, { label: 'Risiko tinggi belum tercakup', value: String(missing.length) }],
      bars: [{ label: 'Jam terpakai', value: total, max: 14, tone: total > budget ? 'warning' : 'accent' }, { label: 'Anggaran tersedia', value: budget, max: 14 }],
      table: { headers: ['Prosedur uji sintetis', 'Jam', 'Prioritas risiko', 'Status rencana'], rows: packages.map(row => [row[1], String(row[2]), row[3], active.includes(row) ? 'Masuk rencana' : 'Belum tercakup']) },
      guidance: [total > budget ? `Rencana melebihi anggaran ${total - budget} jam. Sesuaikan cakupan atau minta penjadwalan ulang.` : 'Rencana berada dalam anggaran.', missing.length ? `Jelaskan bagaimana menangani ${missing.map(row => row[1].toLowerCase()).join(' dan ')} yang belum tercakup.` : 'Risiko tinggi sudah punya prosedur, tetapi ini belum membuktikan kualitas bukti.'].join(' ')
    };
  }
};

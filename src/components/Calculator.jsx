'use client';

import { useState } from 'react';
import { Calculator as CalcIcon, FileText, FileSpreadsheet } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

export default function Calculator() {
  const [activeTab, setActiveTab] = useState('hpp');

  const [hppData, setHppData] = useState({
    productName: '',
    productionUnit: 0,
    rawMaterialMain: 0,
    rawMaterialSub: 0,
    packaging: 0,
    laborCost: 0,
    laborBonus: 0,
    overheadElectricity: 0,
    overheadOther: 0,
    targetMargin: 20,
  });

  const [bepData, setBepData] = useState({
    hargaJual: 0,
    biayaVariabel: 0,
    biayaTetap: 0,
    targetHarian: 0,
  });

  const [hppResult, setHppResult] = useState(null);
  const [bepResult, setBepResult] = useState(null);

  const formatRupiah = (number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);

  const formatInput = (num) => {
    if (num === 0 || num === null || num === undefined || isNaN(num)) return '';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const parseInput = (str) => {
    if (!str) return 0;
    const cleanStr = str.toString().replace(/\D/g, '');
    return parseInt(cleanStr, 10) || 0;
  };

  const handleHppChange = (e) => {
    const { name, value } = e.target;
    if (name === 'productName') {
      setHppData((prev) => ({ ...prev, [name]: value }));
    } else if (name === 'targetMargin') {
      setHppData((prev) => ({ ...prev, [name]: Number(value) || 0 }));
    } else {
      setHppData((prev) => ({ ...prev, [name]: parseInput(value) }));
    }
  };

  const handleBepChange = (e) => {
    const { name, value } = e.target;
    setBepData((prev) => ({ ...prev, [name]: parseInput(value) }));
  };

  const handleCalculateHpp = () => {
    const totalBahanBaku = hppData.rawMaterialMain + hppData.rawMaterialSub + hppData.packaging;
    const totalTenagaKerja = hppData.laborCost + hppData.laborBonus;
    const totalOverhead = hppData.overheadElectricity + hppData.overheadOther;
    const totalBiayaHpp = totalBahanBaku + totalTenagaKerja + totalOverhead;
    const hppPerUnit = hppData.productionUnit > 0 ? totalBiayaHpp / hppData.productionUnit : 0;

    setHppResult({ totalBiayaHpp, hppPerUnit });
  };

  const handleCalculateBep = () => {
    const marginPerUnit = bepData.hargaJual - bepData.biayaVariabel;
    const bepUnit = marginPerUnit > 0 ? Math.ceil(bepData.biayaTetap / marginPerUnit) : 0;
    const bepRupiah = bepUnit * bepData.hargaJual;

    setBepResult({ bepUnit, bepRupiah });
  };

  const hargaRekomendasi = hppResult
    ? hppResult.hppPerUnit * (1 + hppData.targetMargin / 100)
    : 0;

  const exportHppToPdf = () => {
    if (!hppResult) return;
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('PT. ALBERIO PRATAMA ABADI', 14, 15);
    doc.setFontSize(11);
    doc.text('Laporan Perhitungan HPP (Harga Pokok Penjualan)', 14, 22);
    doc.setFontSize(10);
    doc.text(`Produk: ${hppData.productName || 'Produksi Baja Ringan'}`, 14, 30);

    autoTable(doc, {
      startY: 36,
      head: [['Komponen Biaya', 'Nilai']],
      body: [
        ['Jumlah Unit Produksi', `${formatInput(hppData.productionUnit)} Unit`],
        ['Bahan Baku Utama', formatRupiah(hppData.rawMaterialMain)],
        ['Bahan Pendukung', formatRupiah(hppData.rawMaterialSub)],
        ['Kemasan', formatRupiah(hppData.packaging)],
        ['Upah Produksi', formatRupiah(hppData.laborCost)],
        ['Bonus / Insentif', formatRupiah(hppData.laborBonus)],
        ['Listrik & Utilitas', formatRupiah(hppData.overheadElectricity)],
        ['Biaya Lainnya', formatRupiah(hppData.overheadOther)],
        ['Total Biaya HPP', formatRupiah(hppResult.totalBiayaHpp)],
        ['HPP per Unit', formatRupiah(hppResult.hppPerUnit)],
        ['Target Margin', `${hppData.targetMargin}%`],
        ['Harga Jual Rekomendasi', formatRupiah(hargaRekomendasi)],
      ],
    });
    doc.save('Laporan_HPP_Alberio.pdf');
  };

  const exportHppToExcel = () => {
    if (!hppResult) return;
    const data = [
      { Deskripsi: 'Produk', Nilai: hppData.productName || 'Produksi Baja Ringan' },
      { Deskripsi: 'Jumlah Unit Produksi', Nilai: hppData.productionUnit },
      { Deskripsi: 'Bahan Baku Utama', Nilai: hppData.rawMaterialMain },
      { Deskripsi: 'Bahan Pendukung', Nilai: hppData.rawMaterialSub },
      { Deskripsi: 'Kemasan', Nilai: hppData.packaging },
      { Deskripsi: 'Upah Produksi', Nilai: hppData.laborCost },
      { Deskripsi: 'Bonus / Insentif', Nilai: hppData.laborBonus },
      { Deskripsi: 'Listrik & Utilitas', Nilai: hppData.overheadElectricity },
      { Deskripsi: 'Biaya Lainnya', Nilai: hppData.overheadOther },
      { Deskripsi: 'Total Biaya HPP', Nilai: hppResult.totalBiayaHpp },
      { Deskripsi: 'HPP per Unit', Nilai: hppResult.hppPerUnit },
      { Deskripsi: 'Target Margin (%)', Nilai: hppData.targetMargin },
      { Deskripsi: 'Harga Rekomendasi', Nilai: hargaRekomendasi },
    ];
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Laporan HPP');
    XLSX.writeFile(wb, 'Laporan_HPP_Alberio.xlsx');
  };

  const exportBepToPdf = () => {
    if (!bepResult) return;
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('PT. ALBERIO PRATAMA ABADI', 14, 15);
    doc.setFontSize(11);
    doc.text('Laporan Perhitungan BEP (Titik Impas)', 14, 22);

    autoTable(doc, {
      startY: 30,
      head: [['Parameter', 'Nilai']],
      body: [
        ['Harga Jual per Unit', formatRupiah(bepData.hargaJual)],
        ['Biaya Variabel per Unit', formatRupiah(bepData.biayaVariabel)],
        ['Biaya Tetap per Periode', formatRupiah(bepData.biayaTetap)],
        ['BEP (Unit)', `${bepResult.bepUnit.toLocaleString('id-ID')} Unit`],
        ['BEP (Rupiah)', formatRupiah(bepResult.bepRupiah)],
      ],
    });
    doc.save('Laporan_BEP_Alberio.pdf');
  };

  const exportBepToExcel = () => {
    if (!bepResult) return;
    const data = [
      { Deskripsi: 'Harga Jual Per Unit', Nilai: bepData.hargaJual },
      { Deskripsi: 'Biaya Variabel Per Unit', Nilai: bepData.biayaVariabel },
      { Deskripsi: 'Biaya Tetap Per Periode', Nilai: bepData.biayaTetap },
      { Deskripsi: 'BEP (Unit)', Nilai: bepResult.bepUnit },
      { Deskripsi: 'BEP (Rupiah)', Nilai: bepResult.bepRupiah },
    ];
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Laporan BEP');
    XLSX.writeFile(wb, 'Laporan_BEP_Alberio.xlsx');
  };

  const inputClass =
    'w-full bg-surface-base border border-line-hairline rounded-md px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none focus:border-brand-red transition-colors tabular-nums';

  const currencyInput = (name, value, placeholder, onChange) => (
    <div className="relative">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-muted">
        Rp
      </span>
      <input
        type="text"
        name={name}
        value={formatInput(value)}
        onChange={onChange}
        placeholder={placeholder}
        className={`${inputClass} pl-10`}
      />
    </div>
  );

  return (
    <section id="calculator" className="relative py-24 overflow-hidden border-b border-line-hairline">
      {/* Subtle Light Steel Wallpaper Backdrop */}
      <img
        src="/images/steel-bg-light.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-30 dark:opacity-10 pointer-events-none"
      />
      <div className="absolute inset-0 bg-surface-base/88 dark:bg-surface-base/94 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-red mb-2">Simulasi Bisnis Produksi</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.015em] leading-[1.22] text-ink-primary">
              Kalkulator HPP &amp; Titik Impas (BEP)
            </h2>
            <p className="text-ink-secondary text-base mt-3 leading-relaxed">
              Hitung estimasi Harga Pokok Penjualan, rekomendasi harga jual, dan target balik modal
              untuk rencana lini produksi pabrik Anda.
            </p>
          </div>

          <div className="inline-flex rounded-md border border-line-hairline bg-surface-elevated p-1 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('hpp')}
              className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                activeTab === 'hpp'
                  ? 'bg-brand-red text-white'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Hitung HPP &amp; Margin
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('bep')}
              className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors cursor-pointer ${
                activeTab === 'bep'
                  ? 'bg-brand-red text-white'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Hitung BEP
            </button>
          </div>
        </div>

        {/* Calculator Container */}
        <div className="bg-surface-elevated border border-line-hairline rounded-xl p-6 sm:p-8 shadow-xs">
          {activeTab === 'hpp' ? (
            <div className="grid lg:grid-cols-12 gap-8">
              {/* Inputs */}
              <div className="lg:col-span-7 space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 pb-6 border-b border-line-hairline">
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Nama Produk (Opsional)
                    </label>
                    <input
                      type="text"
                      name="productName"
                      value={hppData.productName}
                      onChange={handleHppChange}
                      placeholder="Contoh: Canal C 75 / Spandek"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Jumlah Unit Produksi
                    </label>
                    <input
                      type="text"
                      name="productionUnit"
                      value={formatInput(hppData.productionUnit)}
                      onChange={handleHppChange}
                      placeholder="Contoh: 1.000"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4 pb-6 border-b border-line-hairline">
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Bahan Baku Utama
                    </label>
                    {currencyInput('rawMaterialMain', hppData.rawMaterialMain, '50.000.000', handleHppChange)}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Bahan Pendukung
                    </label>
                    {currencyInput('rawMaterialSub', hppData.rawMaterialSub, '2.500.000', handleHppChange)}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Kemasan &amp; Strapping
                    </label>
                    {currencyInput('packaging', hppData.packaging, '1.000.000', handleHppChange)}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pb-6 border-b border-line-hairline">
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Upah Tenaga Kerja
                    </label>
                    {currencyInput('laborCost', hppData.laborCost, '6.000.000', handleHppChange)}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Bonus / Lembur
                    </label>
                    {currencyInput('laborBonus', hppData.laborBonus, '1.000.000', handleHppChange)}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Listrik &amp; Utilitas
                    </label>
                    {currencyInput('overheadElectricity', hppData.overheadElectricity, '2.000.000', handleHppChange)}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-secondary mb-1.5">
                      Biaya Overhead Lainnya
                    </label>
                    {currencyInput('overheadOther', hppData.overheadOther, '1.500.000', handleHppChange)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCalculateHpp}
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-semibold py-3.5 px-6 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalcIcon size={18} />
                  <span>Hitung HPP Sekarang</span>
                </button>
              </div>

              {/* Output Summary */}
              <div className="lg:col-span-5 bg-surface-subtle border border-line-hairline rounded-lg p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-ink-primary pb-4 border-b border-line-hairline">
                    Ringkasan Perhitungan HPP
                  </h3>

                  {hppResult ? (
                    <div className="pt-5 space-y-5">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm text-ink-secondary">Total Biaya Produksi</span>
                        <span className="text-base font-bold text-ink-primary tabular-nums">
                          {formatRupiah(hppResult.totalBiayaHpp)}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline pb-5 border-b border-line-hairline">
                        <span className="text-sm text-ink-secondary">HPP per Unit</span>
                        <span className="text-2xl font-bold text-brand-red tabular-nums">
                          {formatRupiah(hppResult.hppPerUnit)}
                        </span>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-semibold text-ink-secondary mb-2">
                          <span>Target Margin Keuntungan</span>
                          <span className="text-brand-red tabular-nums">{hppData.targetMargin}%</span>
                        </div>
                        <input
                          type="range"
                          name="targetMargin"
                          min="0"
                          max="100"
                          value={hppData.targetMargin}
                          onChange={handleHppChange}
                          className="w-full accent-brand-red cursor-pointer"
                        />
                      </div>

                      <div className="bg-surface-elevated border border-line-hairline rounded-md p-4 flex justify-between items-center">
                        <span className="text-xs font-semibold text-ink-secondary">
                          Rekomendasi Harga Jual
                        </span>
                        <span className="text-xl font-bold text-ink-primary tabular-nums">
                          {formatRupiah(hargaRekomendasi)}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                          type="button"
                          onClick={exportHppToPdf}
                          className="bg-ink-primary hover:opacity-90 text-surface-elevated text-xs font-semibold py-2.5 px-3 rounded-md flex items-center justify-center gap-1.5 transition-opacity cursor-pointer"
                        >
                          <FileText size={15} />
                          <span>Unduh PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={exportHppToExcel}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold py-2.5 px-3 rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <FileSpreadsheet size={15} />
                          <span>Unduh Excel</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="py-16 text-center">
                      <p className="text-sm text-ink-secondary">
                        Masukkan rincian biaya di sebelah kiri lalu tekan{' '}
                        <strong className="text-ink-primary">Hitung HPP Sekarang</strong>.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-8">
              {/* BEP Inputs */}
              <div className="lg:col-span-7 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-ink-primary mb-1">
                    Harga Jual per Unit
                  </label>
                  <p className="text-xs text-ink-secondary mb-2">
                    Harga jual per batang atau per lembar ke pembeli.
                  </p>
                  {currencyInput('hargaJual', bepData.hargaJual, '75.000', handleBepChange)}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink-primary mb-1">
                    Biaya Variabel per Unit
                  </label>
                  <p className="text-xs text-ink-secondary mb-2">
                    Biaya yang berubah mengikuti jumlah unit terjual (bahan baku + kemasan).
                  </p>
                  {currencyInput('biayaVariabel', bepData.biayaVariabel, '55.000', handleBepChange)}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink-primary mb-1">
                    Biaya Tetap per Periode
                  </label>
                  <p className="text-xs text-ink-secondary mb-2">
                    Biaya operasional tetap bulanan (gaji staf, sewa gudang, listrik dasar).
                  </p>
                  {currencyInput('biayaTetap', bepData.biayaTetap, '25.000.000', handleBepChange)}
                </div>

                <button
                  type="button"
                  onClick={handleCalculateBep}
                  className="w-full bg-brand-red hover:bg-brand-red-hover text-white font-semibold py-3.5 px-6 rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CalcIcon size={18} />
                  <span>Hitung Titik Impas</span>
                </button>
              </div>

              {/* BEP Results */}
              <div className="lg:col-span-5 bg-surface-subtle border border-line-hairline rounded-lg p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-ink-primary pb-4 border-b border-line-hairline">
                    Hasil Titik Impas (BEP)
                  </h3>

                  {bepResult ? (
                    <div className="pt-5 space-y-4">
                      <div className="bg-surface-elevated border border-line-hairline border-l-4 border-l-brand-red rounded-md p-4">
                        <p className="text-xs text-ink-secondary mb-1">Target Penjualan Balik Modal</p>
                        <p className="text-3xl font-bold text-ink-primary tabular-nums">
                          {bepResult.bepUnit.toLocaleString('id-ID')}{' '}
                          <span className="text-base font-medium text-ink-secondary">Unit</span>
                        </p>
                      </div>

                      <div className="bg-surface-elevated border border-line-hairline border-l-4 border-l-emerald-600 rounded-md p-4">
                        <p className="text-xs text-ink-secondary mb-1">Setara Nilai Omzet</p>
                        <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                          {formatRupiah(bepResult.bepRupiah)}
                        </p>
                      </div>

                      <p className="text-xs text-ink-secondary leading-relaxed">
                        Penjualan di atas{' '}
                        <strong className="text-ink-primary">
                          {bepResult.bepUnit.toLocaleString('id-ID')} unit
                        </strong>{' '}
                        menghasilkan keuntungan bersih bagi usaha Anda.
                      </p>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button
                          type="button"
                          onClick={exportBepToPdf}
                          className="bg-ink-primary hover:opacity-90 text-surface-elevated text-xs font-semibold py-2.5 px-3 rounded-md flex items-center justify-center gap-1.5 transition-opacity cursor-pointer"
                        >
                          <FileText size={15} />
                          <span>Unduh PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={exportBepToExcel}
                          className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold py-2.5 px-3 rounded-md flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <FileSpreadsheet size={15} />
                          <span>Unduh Excel</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="py-16 text-center">
                      <p className="text-sm text-ink-secondary">
                        Isi harga jual, biaya variabel, dan biaya tetap lalu tekan{' '}
                        <strong className="text-ink-primary">Hitung Titik Impas</strong>.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

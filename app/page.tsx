'use client';

import { Link } from "@heroui/link";
import { Card, CardBody } from "@heroui/card";
import { useState } from 'react';
import QRScanner from '../components/qr-scanner';

export default function Home() {
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const handleQRScan = (result: string) => {
    setScanResult(result);
    setShowQRScanner(false);
    alert(`扫描结果: ${result}`);
  };

  return (
    <div className="min-h-screen bg-black text-white p-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold">Convertible Items</h1>
        <div>
          <button 
          onClick={() => setShowQRScanner(true)}
          className="text-white text-2xl hover:text-gray-300 transition-colors"
          title="扫描二维码"
        >
          📷
        </button>
        <button>
          ×
        </button>
        </div>
      </div>

      {/* Convertible Items Card */}
      <Card className="bg-gray-900 border border-gray-700 mb-6">
        <CardBody className="p-6">
          {/* Oolong Tea */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <div className="bg-gray-700 rounded-full px-4 py-3 flex items-center justify-between">
                <span className="text-white">Oolong Tea (0%)</span>
                <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm">
                  x8
                </span>
              </div>
            </div>
          </div>

          {/* Electric Blue Razz */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex-1">
              <div className="bg-gray-700 rounded-full px-4 py-3 flex items-center justify-between">
                <span className="text-white">Electric Blue Razz (2%)</span>
                <span className="bg-gray-600 text-white px-3 py-1 rounded-full text-sm">
                  x18
                </span>
              </div>
            </div>
          </div>

          {/* Wallet and Order Info */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Wallet Address</span>
              <div className="flex items-center gap-2">
                <span className="text-white">0x8dea...9Fec</span>
                <button className="text-gray-400">
                  📋
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Order Number</span>
              <span className="text-white">202504211136</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Expired Voucher Card */}
      <Card className="bg-gray-900 border border-gray-700 mb-6">
        <CardBody className="p-6">
          {/* Expired Voucher Message */}
          <div className="flex flex-col items-center justify-center py-8">
            <div className="w-16 h-16 mb-4 flex items-center justify-center">
              {/* Expired voucher icon */}
              <svg className="w-12 h-12 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <p className="text-gray-400 text-center">The voucher has expired.</p>
          </div>

          {/* Wallet and Order Info */}
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Wallet Address</span>
              <div className="flex items-center gap-2">
                <span className="text-white">0x8dea...9Fec</span>
                <button className="text-gray-400">
                  📋
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Order Number</span>
              <span className="text-white">202504211136</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Smart Pods */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
            <div className="w-8 h-8 bg-gray-600 rounded"></div>
          </div>
          <div>
            <h3 className="text-white font-medium">Smart Pods</h3>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              📦 Inventory: 100
            </p>
          </div>
        </div>
        <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-full text-sm font-medium transition-colors">
          Redeem
        </button>
      </div>

      {/* Gen2 Vapes */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-700 rounded-lg flex items-center justify-center">
            <div className="w-8 h-8 bg-gray-600 rounded"></div>
          </div>
          <div>
            <h3 className="text-white font-medium">Gen2 Vapes</h3>
            <p className="text-gray-400 text-sm flex items-center gap-1">
              📦 Inventory: 100
            </p>
          </div>
        </div>
        <button disabled className="bg-gray-600 text-gray-400 px-6 py-2 rounded-full text-sm font-medium cursor-not-allowed">
          Redeem
        </button>
      </div>

      {/* Disabled Smart Pods Example */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-800 rounded-lg flex items-center justify-center opacity-50">
            <div className="w-8 h-8 bg-gray-700 rounded"></div>
          </div>
          <div>
            <h3 className="text-gray-500 font-medium">Smart Pods (Out of Stock)</h3>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              📦 Inventory: 0
            </p>
          </div>
        </div>
        <button disabled className="bg-gray-600 text-gray-400 px-6 py-2 rounded-full text-sm font-medium cursor-not-allowed">
          Redeem
        </button>
      </div>
      
      {showQRScanner && (
        <QRScanner
          onScan={handleQRScan}
          onClose={() => setShowQRScanner(false)}
        />
      )}
    </div>
  );
}

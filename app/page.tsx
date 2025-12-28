'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Import all people data
import elonMusk from '@/data/elon-musk.json';
import steveJobs from '@/data/steve-jobs.json';
import jeffBezos from '@/data/jeff-bezos.json';
import billGates from '@/data/bill-gates.json';

const famousPeople = [elonMusk, steveJobs, jeffBezos, billGates];

export default function HomePage() {
  const [age, setAge] = useState('');
  const router = useRouter();

  const handleDiscover = () => {
    if (age) {
      router.push(`/${age}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-purple-600">AgeLogs</h1>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Discover what famous people were doing at your age
          </h2>
          <p className="text-xl text-gray-600">
            Compare your journey with the legends
          </p>
        </div>

        {/* Age Input */}
        <div className="max-w-md mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Age
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleDiscover()}
                placeholder="Enter your age"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              />
              <button
                onClick={handleDiscover}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Discover →
              </button>
            </div>
          </div>
        </div>

        {/* Famous People Grid */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Browse All Legends</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {famousPeople.map((person) => (
              <Link
                key={person.slug}
                href={`/${person.slug}`}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden block"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-20 h-20 rounded-full bg-gray-200 object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-1">
                        {person.name}
                      </h4>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {person.bio}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end text-purple-600 font-medium text-sm">
                    View Timeline →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
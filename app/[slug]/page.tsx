'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

// Import all people data
import elonMusk from '@/data/elon-musk.json';
import steveJobs from '@/data/steve-jobs.json';
import jeffBezos from '@/data/jeff-bezos.json';
import billGates from '@/data/bill-gates.json';

const allPeople = [elonMusk, steveJobs, jeffBezos, billGates];

export default function DynamicPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  // Check if it's a number (age page) or string (person page)
  const isAge = !isNaN(Number(slug));
  
  if (isAge) {
    return <AgePage age={slug} />;
  } else {
    return <PersonPage slug={slug} />;
  }
}

// AGE PAGE COMPONENT
function AgePage({ age }: { age: string }) {
  const ageNum = parseInt(age);

  const getPersonAtAge = (person: any) => {
    const event = person.timeline.find((t: any) => t.age === ageNum);
    return event ? event.event : null;
  };

  const peopleAtAge = allPeople
    .map(person => ({
      ...person,
      event: getPersonAtAge(person)
    }))
    .filter(person => person.event !== null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link
            href="/"
            className="text-purple-600 hover:text-purple-700 font-medium mb-2 inline-block"
          >
            ← Back to home
          </Link>
          <h1 className="text-3xl font-bold text-purple-600">AgeLogs</h1>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-block bg-purple-600 text-white px-8 py-4 rounded-2xl mb-6">
            <h2 className="text-6xl font-bold">Age {age}</h2>
          </div>
          <p className="text-2xl text-gray-700">
            What famous people were doing at this age
          </p>
        </div>

        {peopleAtAge.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {peopleAtAge.map((person) => (
              <div
                key={person.slug}
                className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-purple-600"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-20 h-20 rounded-full bg-gray-200 object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {person.name}
                    </h3>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {person.event}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/${person.slug}`}
                  className="text-purple-600 hover:text-purple-700 font-medium text-sm inline-block mt-4"
                >
                  View full timeline →
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <p className="text-xl text-gray-600">
              No recorded events for these legends at age {age}
            </p>
            <Link
              href="/"
              className="inline-block mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
            >
              Try another age
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

// PERSON PAGE COMPONENT
function PersonPage({ slug }: { slug: string }) {
  const person = allPeople.find(p => p.slug === slug);

  if (!person) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Person not found</h1>
          <Link href="/" className="text-purple-600 hover:text-purple-700">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link
            href="/"
            className="text-purple-600 hover:text-purple-700 font-medium mb-2 inline-block"
          >
            ← Back to home
          </Link>
          <h1 className="text-3xl font-bold text-purple-600">AgeLogs</h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start gap-6">
            <img
              src={person.image}
              alt={person.name}
              className="w-32 h-32 rounded-full bg-gray-200 object-cover"
            />
            <div className="flex-1">
              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                {person.name}
              </h2>
              <p className="text-lg text-gray-600 mb-4">{person.bio}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Life Timeline</h3>
          <div className="space-y-4">
            {person.timeline.map((item) => (
              <div
                key={item.age}
                className="bg-white rounded-xl shadow-md p-6 border-l-4 border-gray-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg bg-gray-100 text-gray-700">
                      {item.age}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <p className="text-gray-800 text-lg">{item.event}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
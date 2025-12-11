'use client';

import { useState } from 'react';

interface City {
  id: string;
  name: string;
  days: number;
  notes: string;
}

interface Activity {
  id: string;
  cityId: string;
  name: string;
  completed: boolean;
}

export default function SpainTripPlanner() {
  const [tripName, setTripName] = useState('My Spain Adventure');
  const [startDate, setStartDate] = useState('');
  const [cities, setCities] = useState<City[]>([
    { id: '1', name: 'Madrid', days: 3, notes: 'Visit Prado Museum, Royal Palace' },
    { id: '2', name: 'Barcelona', days: 4, notes: 'Sagrada Familia, Park Güell, La Rambla' },
    { id: '3', name: 'Seville', days: 2, notes: 'Alcázar, Cathedral, Flamenco show' },
  ]);
  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', cityId: '1', name: 'Visit Prado Museum', completed: false },
    { id: '2', cityId: '1', name: 'Explore Royal Palace', completed: false },
    { id: '3', cityId: '2', name: 'Tour Sagrada Familia', completed: false },
    { id: '4', cityId: '2', name: 'Walk through Park Güell', completed: false },
    { id: '5', cityId: '3', name: 'Visit Alcázar', completed: false },
  ]);
  const [budget, setBudget] = useState({
    accommodation: 0,
    food: 0,
    transport: 0,
    activities: 0,
  });
  const [newCity, setNewCity] = useState({ name: '', days: 1, notes: '' });
  const [newActivity, setNewActivity] = useState({ cityId: '', name: '' });

  const addCity = () => {
    if (newCity.name.trim()) {
      const city: City = {
        id: Date.now().toString(),
        name: newCity.name,
        days: newCity.days,
        notes: newCity.notes,
      };
      setCities([...cities, city]);
      setNewCity({ name: '', days: 1, notes: '' });
    }
  };

  const removeCity = (id: string) => {
    setCities(cities.filter(c => c.id !== id));
    setActivities(activities.filter(a => a.cityId !== id));
  };

  const addActivity = () => {
    if (newActivity.name.trim() && newActivity.cityId) {
      const activity: Activity = {
        id: Date.now().toString(),
        cityId: newActivity.cityId,
        name: newActivity.name,
        completed: false,
      };
      setActivities([...activities, activity]);
      setNewActivity({ cityId: '', name: '' });
    }
  };

  const toggleActivity = (id: string) => {
    setActivities(activities.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    ));
  };

  const totalDays = cities.reduce((sum, city) => sum + city.days, 0);
  const totalBudget = Object.values(budget).reduce((sum, val) => sum + val, 0);
  const completedActivities = activities.filter(a => a.completed).length;

  const popularCities = [
    { name: 'Madrid', description: 'Capital city, art museums, royal palace' },
    { name: 'Barcelona', description: 'Gaudí architecture, beaches, vibrant culture' },
    { name: 'Seville', description: 'Flamenco, Alcázar, beautiful old town' },
    { name: 'Valencia', description: 'City of Arts and Sciences, paella birthplace' },
    { name: 'Granada', description: 'Alhambra Palace, Moorish architecture' },
    { name: 'Bilbao', description: 'Guggenheim Museum, Basque culture' },
    { name: 'San Sebastián', description: 'Beaches, pintxos, Michelin-starred restaurants' },
    { name: 'Córdoba', description: 'Mezquita, flower-filled patios' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">🇪🇸 Spain Trip Planner</h1>
          <p className="text-gray-600">Plan your perfect Spanish adventure</p>
        </div>

        {/* Trip Overview */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trip Name
              </label>
              <input
                type="text"
                value={tripName}
                onChange={(e) => setTripName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{totalDays}</div>
              <div className="text-sm text-gray-600">Total Days</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{cities.length}</div>
              <div className="text-sm text-gray-600">Cities</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {completedActivities}/{activities.length}
              </div>
              <div className="text-sm text-gray-600">Activities Done</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cities Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-2xl font-semibold mb-4">Cities & Itinerary</h2>
              
              {/* Add City Form */}
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h3 className="font-medium mb-3">Add a City</h3>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="City name"
                    value={newCity.name}
                    onChange={(e) => setNewCity({ ...newCity, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Days</label>
                      <input
                        type="number"
                        min="1"
                        value={newCity.days}
                        onChange={(e) => setNewCity({ ...newCity, days: parseInt(e.target.value) || 1 })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      onClick={addCity}
                      className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Add City
                    </button>
                  </div>
                  <textarea
                    placeholder="Notes (optional)"
                    value={newCity.notes}
                    onChange={(e) => setNewCity({ ...newCity, notes: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows={2}
                  />
                </div>
              </div>

              {/* Cities List */}
              <div className="space-y-4">
                {cities.map((city) => (
                  <div key={city.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{city.name}</h3>
                        <p className="text-sm text-gray-600">{city.days} {city.days === 1 ? 'day' : 'days'}</p>
                      </div>
                      <button
                        onClick={() => removeCity(city.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                    {city.notes && (
                      <p className="text-sm text-gray-600 mb-3">{city.notes}</p>
                    )}
                    <div className="mt-3">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">Activities:</h4>
                      <div className="space-y-1">
                        {activities
                          .filter(a => a.cityId === city.id)
                          .map(activity => (
                            <label key={activity.id} className="flex items-center space-x-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={activity.completed}
                                onChange={() => toggleActivity(activity.id)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className={activity.completed ? 'line-through text-gray-400' : 'text-gray-700'}>
                                {activity.name}
                              </span>
                            </label>
                          ))}
                      </div>
                      <div className="mt-2">
                        <select
                          value={newActivity.cityId}
                          onChange={(e) => setNewActivity({ ...newActivity, cityId: e.target.value })}
                          className="text-sm px-2 py-1 border border-gray-300 rounded mr-2"
                        >
                          <option value="">Add activity to...</option>
                          {cities.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                        {newActivity.cityId === city.id && (
                          <div className="flex gap-2 mt-2">
                            <input
                              type="text"
                              placeholder="Activity name"
                              value={newActivity.name}
                              onChange={(e) => setNewActivity({ ...newActivity, name: e.target.value })}
                              className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                              onKeyPress={(e) => e.key === 'Enter' && addActivity()}
                            />
                            <button
                              onClick={addActivity}
                              className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                              Add
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Popular Cities Suggestions */}
              <div className="mt-6 pt-6 border-t">
                <h3 className="font-medium mb-3">Popular Spanish Cities</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {popularCities.map((city) => (
                    <button
                      key={city.name}
                      onClick={() => {
                        if (!cities.find(c => c.name === city.name)) {
                          setNewCity({ name: city.name, days: 2, notes: city.description });
                        }
                      }}
                      disabled={!!cities.find(c => c.name === city.name)}
                      className="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <div className="font-medium">{city.name}</div>
                      <div className="text-xs text-gray-600">{city.description}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Budget & Info Sidebar */}
          <div className="space-y-6">
            {/* Budget Tracker */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">Budget Tracker</h2>
              <div className="space-y-4">
                {Object.entries(budget).map(([key, value]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                      {key} (€)
                    </label>
                    <input
                      type="number"
                      value={value || ''}
                      onChange={(e) => setBudget({ ...budget, [key]: parseFloat(e.target.value) || 0 })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                    />
                  </div>
                ))}
                <div className="pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Budget:</span>
                    <span className="text-xl font-bold text-green-600">€{totalBudget.toLocaleString()}</span>
                  </div>
                  {totalDays > 0 && (
                    <div className="text-sm text-gray-600 mt-1">
                      €{(totalBudget / totalDays).toFixed(2)} per day
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Travel Tips */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold mb-4">Travel Tips</h2>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">✈️</span>
                  <span>Book flights 2-3 months in advance for best prices</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">🚂</span>
                  <span>Renfe trains connect major cities efficiently</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">🍽️</span>
                  <span>Lunch is typically 2-4pm, dinner 9-11pm</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">💶</span>
                  <span>Average daily budget: €50-100 per person</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">🌍</span>
                  <span>Learn basic Spanish phrases - locals appreciate it!</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">🎫</span>
                  <span>Book popular attractions (Alhambra, Sagrada Familia) in advance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Export/Print Section */}
        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Export Your Plan</h2>
          <div className="flex gap-4">
            <button
              onClick={() => {
                const plan = {
                  tripName,
                  startDate,
                  cities,
                  activities,
                  budget,
                  totalDays,
                };
                const blob = new Blob([JSON.stringify(plan, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'spain-trip-plan.json';
                a.click();
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Export as JSON
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Print Plan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import config from '../constants.js';

const DashboardPage = ({ user, donuts, onLogout, onLoadDonuts, onCreateDonut }) => {
  const [newDonut, setNewDonut] = useState({ name: '', description: '', price: '' });
  const [photoFile, setPhotoFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    onLoadDonuts();
  }, [onLoadDonuts]);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
        setPhotoFile(e.target.files[0]);
    }
  };

  const handleCreateDonut = async (e) => {
    e.preventDefault();
    if (!photoFile) {
        alert('Please upload a photo for the donut.');
        return;
    }
    setIsSubmitting(true);
    await onCreateDonut({ 
        name: newDonut.name, 
        description: newDonut.description, 
        price: parseFloat(newDonut.price) 
    }, photoFile);
    setNewDonut({ name: '', description: '', price: '' });
    setPhotoFile(null);
    e.target.reset(); // Reset file input
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome, {user.name}!
            </h1>
            <p className="text-gray-600">Manage your donut creations at DonutHub.</p>
          </div>
          <div className="space-x-3">
            <a 
              href={`${config.BACKEND_URL}/admin`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition"
            >
              Admin Panel
            </a>
            <button 
              onClick={onLogout}
              className="inline-block bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </header>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Add a New Donut</h2>
              <form onSubmit={handleCreateDonut} className="space-y-4">
                <input type="text" placeholder="Donut Name" value={newDonut.name} onChange={(e) => setNewDonut({...newDonut, name: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" required />
                <textarea placeholder="Description" value={newDonut.description} onChange={(e) => setNewDonut({...newDonut, description: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" rows="3" />
                <input type="number" placeholder="Price (USD)" value={newDonut.price} onChange={(e) => setNewDonut({...newDonut, price: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" step="0.01" min="0" required />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Donut Photo</label>
                  <input type="file" onChange={handleFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100" accept="image/*" required />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md font-semibold hover:bg-indigo-700 transition disabled:bg-indigo-300">
                  {isSubmitting ? 'Adding...' : 'Add Donut'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Your Donut Menu</h2>
              {donuts.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No donuts yet. Add your first creation using the form!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {donuts.map(donut => (
                    <div key={donut.id} className="border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                      {donut.photo?.thumbnail?.url && <img src={donut.photo.thumbnail.url} alt={donut.name} className="w-full h-48 object-cover"/>}
                      <div className="p-4">
                        <h3 className="font-semibold text-lg text-gray-900">{donut.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{donut.description}</p>
                        <div className="flex justify-between items-center mt-4">
                           <p className="text-indigo-600 font-bold text-lg">${donut.price}</p>
                           <span className={`px-2 py-1 text-xs font-semibold rounded-full ${donut.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                             {donut.status}
                           </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

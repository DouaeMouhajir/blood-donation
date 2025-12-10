import React, { useState, useMemo } from 'react';
import { Search, Droplet, MapPin, Calendar, Phone, User, Heart, X, Plus } from 'lucide-react';

const BloodDonationApp = () => {
  const [searchBloodType, setSearchBloodType] = useState('');
  const [searchCity, setSearchCity] = useState('');
  const [showForm, setShowForm] = useState(false);
  
  // État pour le formulaire
  const [formData, setFormData] = useState({
    name: '',
    bloodType: '',
    city: '',
    address: '',
    phone: '',
    email: '',
    birthDate: '',
  });

  // Données des donneurs
  const [donors, setDonors] = useState([
    { id: 1, name: "Ahmed Benali", bloodType: "O+", city: "Fès", address: "Hay Salam, Rue 15", phone: "0612345678", birthDate: "1990-05-15", available: true },
    { id: 2, name: "Fatima Zahra", bloodType: "A+", city: "Rabat", address: "Agdal, Avenue Hassan II", phone: "0623456789", birthDate: "1985-08-22", available: true },
    { id: 3, name: "Mohammed Alami", bloodType: "B+", city: "Casablanca", address: "Maarif, Bd Zerktouni", phone: "0634567890", birthDate: "1992-03-10", available: false },
    { id: 4, name: "Nadia El Fassi", bloodType: "O-", city: "Fès", address: "Ville Nouvelle, Rue des Almohades", phone: "0645678901", birthDate: "1988-11-30", available: true },
    { id: 5, name: "Karim Tazi", bloodType: "AB+", city: "Marrakech", address: "Guéliz, Avenue Mohammed V", phone: "0656789012", birthDate: "1995-07-18", available: true },
    { id: 6, name: "Sanaa Idrissi", bloodType: "A-", city: "Tanger", address: "Centre Ville, Rue de la Liberté", phone: "0667890123", birthDate: "1991-02-25", available: true },
    { id: 7, name: "Youssef Chaoui", bloodType: "O+", city: "Rabat", address: "Hassan, Rue Moulay Ismail", phone: "0678901234", birthDate: "1987-09-12", available: true },
    { id: 8, name: "Laila Bennani", bloodType: "B-", city: "Casablanca", address: "Anfa, Rue des Erables", phone: "0689012345", birthDate: "1993-06-08", available: false },
    { id: 9, name: "Omar Rachidi", bloodType: "A+", city: "Fès", address: "Zouagha, Rue du Commerce", phone: "0690123456", birthDate: "1989-12-20", available: true },
    { id: 10, name: "Zineb Amrani", bloodType: "O+", city: "Meknès", address: "Hamria, Avenue FAR", phone: "0601234567", birthDate: "1994-04-15", available: true },
  ]);

  const bloodTypes = ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"];

  // Gérer les changements du formulaire
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Soumettre le formulaire
  const handleSubmit = () => {
    // Validation
    if (!formData.name || !formData.bloodType || !formData.city || !formData.phone || !formData.birthDate) {
      alert('⚠️ Veuillez remplir tous les champs obligatoires !');
      return;
    }

    // Validation téléphone
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert('⚠️ Le numéro de téléphone doit contenir exactement 10 chiffres !');
      return;
    }

    // Créer un nouveau donneur
    const newDonor = {
      id: donors.length + 1,
      name: formData.name,
      bloodType: formData.bloodType,
      city: formData.city,
      address: formData.address || 'Non renseignée',
      phone: formData.phone,
      birthDate: formData.birthDate,
      available: true
    };

    // Ajouter à la liste
    setDonors([...donors, newDonor]);

    // Réinitialiser le formulaire
    setFormData({
      name: '',
      bloodType: '',
      city: '',
      address: '',
      phone: '',
      email: '',
      birthDate: '',
    });

    // Fermer le modal
    setShowForm(false);

    // Message de succès
    alert('✅ Félicitations ! Votre inscription a été enregistrée avec succès.\n\nVous êtes maintenant visible dans la liste des donneurs. Merci de votre engagement ! 🩸❤️');
  };

  // Filtrer les donneurs
  const filteredDonors = useMemo(() => {
    return donors.filter(donor => {
      const matchBloodType = searchBloodType === '' || donor.bloodType === searchBloodType;
      const matchCity = searchCity === '' || donor.city.toLowerCase().includes(searchCity.toLowerCase());
      return matchBloodType && matchCity;
    });
  }, [searchBloodType, searchCity, donors]);

  const getBloodTypeColor = (type) => {
    const colors = {
      "O+": "bg-red-600", "O-": "bg-red-700",
      "A+": "bg-rose-600", "A-": "bg-rose-700",
      "B+": "bg-pink-600", "B-": "bg-pink-700",
      "AB+": "bg-red-500", "AB-": "bg-red-800"
    };
    return colors[type] || "bg-red-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-red-100 to-rose-200">
      {/* Header */}
      <header className="bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-2xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Droplet className="w-10 h-10" fill="white" />
              <div>
                <h1 className="text-3xl font-bold">Blood Donors Morocco</h1>
                <p className="text-red-100 text-sm">Sauvez des vies, donnez du sang 🩸</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-red-50 transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              Devenir Donneur
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Donneurs</p>
                <p className="text-3xl font-bold text-red-600">{donors.length}</p>
              </div>
              <User className="w-12 h-12 text-red-200" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Disponibles</p>
                <p className="text-3xl font-bold text-green-600">{donors.filter(d => d.available).length}</p>
              </div>
              <Droplet className="w-12 h-12 text-green-200" fill="currentColor" />
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Villes</p>
                <p className="text-3xl font-bold text-blue-600">{[...new Set(donors.map(d => d.city))].length}</p>
              </div>
              <MapPin className="w-12 h-12 text-blue-200" />
            </div>
          </div>
        </div>

        {/* Barres de recherche */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Search className="w-6 h-6 text-red-600" />
            Rechercher un donneur
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Groupe Sanguin
              </label>
              <select
                value={searchBloodType}
                onChange={(e) => setSearchBloodType(e.target.value)}
                className="w-full px-4 py-3 border-2 border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
              >
                <option value="">Tous les groupes</option>
                {bloodTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ville
              </label>
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="Ex: Fès, Rabat, Casa..."
                className="w-full px-4 py-3 border-2 border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
              />
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            {filteredDonors.length} donneur(s) trouvé(s)
          </div>
        </div>

        {/* Liste des donneurs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonors.map(donor => (
            <div 
              key={donor.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-t-4 border-red-600"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">{donor.name}</h3>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mt-2 ${donor.available ? 'bg-green-500' : 'bg-gray-400'}`}>
                      {donor.available ? '✓ Disponible' : '✗ Non disponible'}
                    </span>
                  </div>
                  <div className={`${getBloodTypeColor(donor.bloodType)} text-white px-4 py-2 rounded-lg font-bold text-lg shadow-md`}>
                    {donor.bloodType}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2 text-gray-600">
                    <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-800">{donor.city}</p>
                      <p className="text-sm">{donor.address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span className="text-sm">Né(e) le {new Date(donor.birthDate).toLocaleDateString('fr-FR')}</span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600">
                    <Phone className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <a href={`tel:${donor.phone}`} className="text-sm hover:text-red-600 font-medium">
                      {donor.phone}
                    </a>
                  </div>
                </div>

                <button 
                  className="w-full mt-4 bg-gradient-to-r from-red-600 to-rose-600 text-white py-3 rounded-lg font-semibold hover:from-red-700 hover:to-rose-700 transition-all duration-300 shadow-md hover:shadow-lg"
                  onClick={() => window.location.href = `tel:${donor.phone}`}
                >
                  Contacter
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDonors.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-lg">
            <Droplet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-600">Aucun donneur trouvé</p>
            <p className="text-gray-400 mt-2">Essayez de modifier vos critères de recherche</p>
          </div>
        )}
      </div>

      {/* Modal Formulaire d'inscription */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header du modal */}
            <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white p-6 rounded-t-2xl sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Droplet className="w-8 h-8" fill="white" />
                  <h2 className="text-2xl font-bold">Devenir Donneur</h2>
                </div>
                <button
                  onClick={() => setShowForm(false)}
                  className="hover:bg-red-700 p-2 rounded-lg transition"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <p className="text-red-100 text-sm mt-2">Remplissez ce formulaire pour rejoindre notre communauté de héros 🦸</p>
            </div>

            {/* Formulaire */}
            <div className="p-6 space-y-4">
              {/* Nom complet */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Ex: Ahmed Benali"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                />
              </div>

              {/* Groupe sanguin */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Groupe sanguin <span className="text-red-600">*</span>
                </label>
                <select
                  name="bloodType"
                  value={formData.bloodType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                >
                  <option value="">Sélectionnez votre groupe</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Date de naissance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date de naissance <span className="text-red-600">*</span>
                </label>
                <input
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                />
              </div>

              {/* Ville */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ville <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Ex: Casablanca"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                />
              </div>

              {/* Adresse */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse complète
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Ex: Hay Mohammadi, Rue 12"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                />
              </div>

              {/* Téléphone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Ex: 0612345678"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                />
                <p className="text-xs text-gray-500 mt-1">Format: 10 chiffres (ex: 0612345678)</p>
              </div>

              {/* Email (optionnel) */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (optionnel)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Ex: ahmed@email.com"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                />
              </div>

              {/* Message info */}
              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded">
                <p className="text-sm text-red-800">
                  <strong>Important :</strong> Vos informations seront visibles publiquement pour aider ceux qui ont besoin de sang. Assurez-vous d'être disponible pour donner.
                </p>
              </div>

              {/* Boutons */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-lg font-semibold hover:from-red-700 hover:to-rose-700 transition shadow-lg"
                >
                  S'inscrire
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-red-600 to-rose-600 text-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="flex items-center justify-center gap-2">
            <Heart className="w-5 h-5" fill="white" />
            Ensemble, sauvons des vies
            <Heart className="w-5 h-5" fill="white" />
          </p>
          <p className="text-red-100 text-sm mt-2">Blood Donors Morocco © 2025</p>
        </div>
      </footer>
    </div>
  );
};

export default BloodDonationApp;
import axios from "axios";
import { useEffect, useState } from "react";
import CustomSelect from "../CustomSelect/CustomSelect";

const SearchDonors = () => {
  const [districts, setDistricts] = useState([]);
  const [upazilas, setUpazilas] = useState([]);
  const [filteredUpazilas, setFilteredUpazilas] = useState([]);

  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState("");
  const [upazila, setUpazila] = useState("");

  const [donors, setDonors] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  // load districts & upazilas
  useEffect(() => {
    axios.get("/upazila.json")
      .then(res => setUpazilas(res.data.upazilas))
      .catch(console.error);

    axios.get("/district.json")
      .then(res => setDistricts(res.data.districts))
      .catch(console.error);
  }, []);

  // filter upazilas by district
  useEffect(() => {
    if (district) {
      const selectedDistrict = districts.find(d => d.name === district);
      if (selectedDistrict) {
        setFilteredUpazilas(
          upazilas.filter(u => u.district_id === selectedDistrict.id)
        );
      }
    } else {
      setFilteredUpazilas([]);
    }
    setUpazila("");
  }, [district, districts, upazilas]);

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearched(true);
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:5000/users/search?blood=${bloodGroup}&district=${district}&upazila=${upazila}`
      );

      const data = await res.json();
      console.log("SEARCH RESULT:", data); // 👈 debug
      setDonors(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Search Blood Donors 🩸</h1>

      {/* SEARCH FORM */}
      <form onSubmit={handleSearch} className="grid md:grid-cols-4 gap-4 mb-8">

        {/* Blood Group */}
        <CustomSelect
          options={[
            { value: '', label: 'Blood Group' },
            { value: 'A+', label: 'A+' },
            { value: 'A-', label: 'A-' },
            { value: 'B+', label: 'B+' },
            { value: 'B-', label: 'B-' },
            { value: 'AB+', label: 'AB+' },
            { value: 'AB-', label: 'AB-' },
            { value: 'O+', label: 'O+' },
            { value: 'O-', label: 'O-' }
          ]}
          value={bloodGroup}
          onChange={setBloodGroup}
          placeholder="Blood Group"
          required
        />

        {/* District */}
        <CustomSelect
          options={[
            { value: '', label: 'District' },
            ...districts.map(d => ({ value: d.name, label: d.name }))
          ]}
          value={district}
          onChange={setDistrict}
          placeholder="District"
          required
        />

        {/* Upazila */}
        <CustomSelect
          options={[
            { value: '', label: 'Upazila' },
            ...filteredUpazilas.map(u => ({ value: u.name, label: u.name }))
          ]}
          value={upazila}
          onChange={setUpazila}
          placeholder="Upazila"
          required
        />

        <button className="btn-gradient">Search</button>
      </form>

      {/* RESULT SECTION */}
      {searched && (
        <>
          {loading && <p className="text-center">Loading...</p>}

          {!loading && donors.length === 0 && (
            <p className="text-center text-gray-500">
              No donors found 😔
            </p>
          )}

          {!loading && donors.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-pink-gradient text-white">
                    <th className="px-4 py-3 text-left font-semibold">Name</th>
                    <th className="px-4 py-3 text-left font-semibold">Email</th>
                    <th className="px-4 py-3 text-left font-semibold">Blood</th>
                    <th className="px-4 py-3 text-left font-semibold">District</th>
                    <th className="px-4 py-3 text-left font-semibold">Upazila</th>
                  </tr>
                </thead>
                <tbody>
                  {donors.map((donor, index) => (
                    <tr 
                      key={donor._id}
                      className={`border-b border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                        index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50 dark:bg-gray-700'
                      }`}
                    >
                      <td className="px-4 py-3">{donor.name}</td>
                      <td className="px-4 py-3">{donor.email}</td>
                      <td className="px-4 py-3 font-semibold text-red-600 dark:text-red-400">{donor.blood}</td>
                      <td className="px-4 py-3">{donor.district}</td>
                      <td className="px-4 py-3">{donor.upazila}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SearchDonors;

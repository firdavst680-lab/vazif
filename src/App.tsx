import React, { useState, useEffect } from 'react';
import './App.css';

interface EmployeeData {
  no: number;
  ism: string;
  familiya: string;
  yosh: string;
  maosh: string;
  currency: string;
  manzil: string;
  lavozimTuri: string;
}

const App: React.FC = () => {
  // Load data from localStorage on initial render
  const [users, setUsers] = useState<EmployeeData[]>(() => {
    const saved = localStorage.getItem('usersData');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  // Save to localStorage whenever users array changes
  useEffect(() => {
    localStorage.setItem('usersData', JSON.stringify(users));
  }, [users]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterLavozim, setFilterLavozim] = useState('');
  const [filterManzil, setFilterManzil] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form states
  const [ism, setIsm] = useState('');
  const [familiya, setFamiliya] = useState('');
  const [yosh, setYosh] = useState('');
  const [maosh, setMaosh] = useState('');
  const [currency, setCurrency] = useState('UZS');
  const [lavozim, setLavozim] = useState('');
  const [manzil, setManzil] = useState('');

  const resetForm = () => {
    setIsm('');
    setFamiliya('');
    setYosh('');
    setMaosh('');
    setCurrency('UZS');
    setLavozim('');
    setManzil('');
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ism.trim() || !familiya.trim() || !yosh || !maosh || !lavozim || !manzil) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }
    
    const newUser: EmployeeData = {
      no: users.length > 0 ? Math.max(...users.map(u => u.no)) + 1 : 1,
      ism: ism.trim(),
      familiya: familiya.trim(),
      yosh: yosh.trim(),
      maosh: maosh.trim(),
      currency,
      manzil,
      lavozimTuri: lavozim,
    };
    
    setUsers([...users, newUser]);
    
    // Close modal and clear inputs
    handleCloseModal();
  };

  const filteredUsers = users.filter(user => {
    const fullName = `${user.ism} ${user.familiya}`.toLowerCase();
    
    const matchSearch = fullName.includes(searchQuery.toLowerCase());
    const matchLavozim = filterLavozim ? user.lavozimTuri === filterLavozim : true;
    const matchManzil = filterManzil ? user.manzil === filterManzil : true;

    return matchSearch && matchLavozim && matchManzil;
  });

  return (
    <div className="admin-panel">
      {/* Top Search Toolbar */}
      <div className="toolbar">
        <div className="toolbar-left">
          <input 
            type="text" 
            className="search-input" 
            placeholder="F.I.Sh bo'yicha qidiruv..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="toolbar-right">
          <select 
            className="custom-select filter-select" 
            value={filterLavozim}
            onChange={(e) => setFilterLavozim(e.target.value)}
          >
            <option value="">Barcha lavozimlar</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Manager">Manager</option>
          </select>
          
          <select 
            className="custom-select filter-select" 
            value={filterManzil}
            onChange={(e) => setFilterManzil(e.target.value)}
          >
            <option value="">Barcha manzillar</option>
            <option value="Tashkent">Tashkent</option>
            <option value="Samarkand">Samarkand</option>
            <option value="Bukhara">Bukhara</option>
          </select>

          <button className="btn btn-green btn-add" onClick={handleOpenModal}>
            Qo'shish
          </button>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Yangi xodim qo'shish</h3>
            <form onSubmit={handleSave}>
              <div className="modal-form-grid">
                <div className="form-group">
                  <label>Ism</label>
                  <input 
                    type="text" 
                    placeholder="Ism..."
                    value={ism}
                    onChange={(e) => setIsm(e.target.value)}
                    className="custom-input"
                  />
                </div>
                <div className="form-group">
                  <label>Familiya</label>
                  <input 
                    type="text" 
                    placeholder="Familiya..."
                    value={familiya}
                    onChange={(e) => setFamiliya(e.target.value)}
                    className="custom-input"
                  />
                </div>
                <div className="form-group">
                  <label>Yosh</label>
                  <input 
                    type="number" 
                    placeholder="Yosh..."
                    value={yosh}
                    onChange={(e) => setYosh(e.target.value)}
                    className="custom-input"
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label>Maosh va valyuta</label>
                  <div className="salary-input-group">
                    <input 
                      type="number" 
                      placeholder="Maosh..."
                      value={maosh}
                      onChange={(e) => setMaosh(e.target.value)}
                      className="custom-input"
                      min="0"
                    />
                    <select 
                      value={currency} 
                      onChange={(e) => setCurrency(e.target.value)}
                      className="custom-select currency-select"
                    >
                      <option value="UZS">UZS</option>
                      <option value="$">$</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Lavozim turi</label>
                  <select 
                    value={lavozim} 
                    onChange={(e) => setLavozim(e.target.value)}
                    className="custom-select"
                  >
                    <option value="" disabled>Lavozim tanlang...</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Manager">Manager</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Manzil</label>
                  <select 
                    value={manzil} 
                    onChange={(e) => setManzil(e.target.value)}
                    className="custom-select"
                  >
                    <option value="" disabled>Viloyatni tanlang...</option>
                    <option value="Tashkent">Tashkent</option>
                    <option value="Samarkand">Samarkand</option>
                    <option value="Bukhara">Bukhara</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn btn-gray" onClick={handleCloseModal}>
                  Bekor qilish
                </button>
                <button type="submit" className="btn btn-blue">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table Section */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Ism</th>
              <th>Familiya</th>
              <th>Yosh</th>
              <th>Maosh</th>
              <th>Lavozim turi</th>
              <th>Manzil</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((row, index) => (
                <tr key={row.no}>
                  <td>{index + 1}</td>
                  <td>{row.ism}</td>
                  <td>{row.familiya}</td>
                  <td>{row.yosh}</td>
                  <td>{row.maosh} {row.currency}</td>
                  <td>{row.lavozimTuri}</td>
                  <td>{row.manzil}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '32px', color: '#94a3b8' }}>
                  Foydalanuvchi topilmadi
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;

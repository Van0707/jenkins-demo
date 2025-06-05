import React, { Component } from 'react';

class Account extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      password: '',
      username: '',
      location: '',
      birthdate: '',
      profileImage: null,
      accountType: 'personal',
      showConfirmModal: false, 
      showDeleteConfirmModal: false, // Modal konfirmasi untuk hapus profil
      editing: false, // Menandakan apakah sedang mengedit profil yang sudah ada
    };
  }

  handleInputChange = (event) => {
    const { id, value, files } = event.target;
    this.setState({
      [id]: files ? files[0] : value
    });
  };

  handleSubmit = (event) => {
    event.preventDefault();
    this.setState({ showConfirmModal: true }); // Menampilkan modal konfirmasi
  };

  handleConfirm = (confirmed) => {
    if (confirmed) {
      // Simpan data profil ke localStorage
      if (this.state.editing) {
        // Update data profil jika sedang mengedit
        localStorage.setItem('userProfile', JSON.stringify(this.state));
        alert('Profil Berhasil Diperbarui!');
      } else {
        // Simpan data baru
        localStorage.setItem('userProfile', JSON.stringify(this.state));
        alert('Profil Berhasil Dibuat!');
      }
    }
    this.setState({ showConfirmModal: false }); // Menutup modal setelah konfirmasi
  };

  handleDelete = () => {
    const confirmDelete = window.confirm('Apakah Anda yakin ingin menghapus profil Anda?');
    if (confirmDelete) {
      localStorage.removeItem('userProfile'); // Menghapus profil dari localStorage
      this.setState({
        name: '',
        email: '',
        password: '',
        username: '',
        location: '',
        birthdate: '',
        profileImage: null,
        accountType: 'personal',
      });
      alert('Profil Berhasil Dihapus!');
    }
  };

  componentDidMount() {
    // Memuat data profil dari localStorage jika ada
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      this.setState({ ...profile, editing: true }); // Menandakan bahwa ini adalah profil yang sudah ada dan sedang diedit
    }
  }

  render() {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#E3FCEC',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: '',
        padding: '25px'
      }}>
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '800px',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '20px',
            textAlign: 'center'
          }}>
            <h2 style={{
              margin: 0,
              fontSize: '28px',
              fontWeight: 'bold'
            }}>
              Account Settings
            </h2>
          </div>

          {/* Form */}
          <form
            onSubmit={this.handleSubmit}
            style={{
              padding: '20px',
              display: 'grid',
              gap: '20px'
            }}
          >
            {/* Input Fields */}
            {[
              { id: 'name', label: '👤 Nama Lengkap', placeholder: 'Masukkan nama lengkap', type: 'text' },
              { id: 'username', label: '🏷️ Username', placeholder: 'Pilih username', type: 'text' },
              { id: 'email', label: '📧 Email', placeholder: 'Masukkan email', type: 'email' },
              { id: 'location', label: '🌍 Lokasi', placeholder: 'Kota/Negara', type: 'text' },
              { id: 'password', label: '🔐 Kata Sandi Baru', placeholder: 'Masukkan kata sandi', type: 'password' },
              { id: 'birthdate', label: '🎂 Tanggal Lahir', placeholder: '', type: 'date' }
            ].map((field, index) => (
              <div key={index}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  color: '#2c3e50',
                  fontWeight: 'bold'
                }}>
                  {field.label}
                </label>
                <input
                  id={field.id}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={this.state[field.id]}
                  onChange={this.handleInputChange}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '1px solid #ddd',
                    borderRadius: '10px',
                    transition: 'box-shadow 0.3s ease'
                  }}
                  onFocus={(e) => (e.target.style.boxShadow = '0 0 8px rgba(0, 128, 0, 0.5)')}
                  onBlur={(e) => (e.target.style.boxShadow = 'none')}
                />
              </div>
            ))}

            {/* Submit Button */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              marginTop: '20px'
            }}>
              <button
                type="submit"
                style={{
                  background: 'green',
                  color: 'white',
                  border: 'none',
                  padding: '12px 40px',
                  borderRadius: '30px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  transition: 'transform 0.3s ease, background-color 0.3s ease',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'scale(1.1)';
                  e.target.style.backgroundColor = '#2E7D32';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'scale(1)';
                  e.target.style.backgroundColor = 'green';
                }}
              >
                {this.state.editing ? 'Simpan Perubahan' : 'Buat Profil'}
              </button>
            </div>
          </form>

          {/* Delete Button */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            margin: '20px'
          }}>
            <button
              onClick={() => this.setState({ showDeleteConfirmModal: true })}
              style={{
                background: '#FA812F',
                color: 'white',
                border: 'none',
                padding: '10px 33px',
                borderRadius: '30px',
                cursor: 'pointer',
                fontSize: '16px',
                transition: 'transform 0.3s ease, background-color 0.3s ease',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'scale(1.1)';
                e.target.style.backgroundColor = '#FF2929';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.backgroundColor = 'red';
              }}
            >
              Hapus Profil
            </button>
          </div>
        </div>

        {/* Confirm Modal */}
        {this.state.showConfirmModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
              width: '90%',
              maxWidth: '400px',
              textAlign: 'center',
              position: 'relative',
              animation: 'scaleUp 0.3s ease'
            }}>
              <button
                onClick={() => this.setState({ showConfirmModal: false })}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'transparent',
                  border: 'none',
                  fontSize: '20px',
                  cursor: 'pointer',
                  color: '#aaa',
                  fontWeight: 'bold'
                }}
                onMouseOver={(e) => (e.target.style.color = '#000')}
                onMouseOut={(e) => (e.target.style.color = '#aaa')}
              >
                ×
              </button>
              <h3 style={{ marginBottom: '15px', fontWeight: 'bold' }}>Konfirmasi</h3>
              <p style={{ marginBottom: '20px', fontSize: '16px' }}>
                Apakah Anda yakin ingin menyimpan perubahan?
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'space-around'
              }}>
                <button
                  onClick={() => this.handleConfirm(true)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: 'green',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Ya
                </button>
                <button
                  onClick={() => this.handleConfirm(false)}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: 'red',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Tidak
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirm Modal */}
        {this.state.showDeleteConfirmModal && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{
              background: 'white',
              padding: '20px',
              borderRadius: '15px',
              boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
              width: '90%',
              maxWidth: '400px',
              textAlign: 'center',
              position: 'relative',
              animation: 'scaleUp 0.3s ease'
            }}>
              <button
                onClick={() => this.setState({ showDeleteConfirmModal: false })}
                style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  background: 'transparent',
                  border: 'none',
                  fontSize: '20px',
                  cursor: 'pointer',
                  color: '#aaa',
                  fontWeight: 'bold'
                }}
                onMouseOver={(e) => (e.target.style.color = '#000')}
                onMouseOut={(e) => (e.target.style.color = '#aaa')}
              >
                ×
              </button>
              <h3 style={{ marginBottom: '15px', fontWeight: 'bold' }}>Konfirmasi Penghapusan</h3>
              <p style={{ marginBottom: '20px', fontSize: '16px' }}>
                Apakah Anda yakin ingin menghapus profil Anda?
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'space-around'
              }}>
                <button
                  onClick={this.handleDelete}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: 'red',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Ya
                </button>
                <button
                  onClick={() => this.setState({ showDeleteConfirmModal: false })}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: 'green',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Tidak
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default Account;
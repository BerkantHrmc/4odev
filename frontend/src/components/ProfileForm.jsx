import React, { useState, useEffect } from 'react';
import { Modal, Button, TextInput, Label, Select, FileInput, Alert, Spinner } from 'flowbite-react';
import api from '../Services/api'; 
import { getProfileTypes } from '../Services/profileTypeService'; 

const ProfileForm = ({ isOpen, onClose, profileToEdit, onSuccess }) => {
  const isUpdating = !!profileToEdit;
  const initialFormState = {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    profileTypeId: profileToEdit?.profileType?.id?.toString() || '', 
    photo: null, 
    currentPhotoUrl: profileToEdit?.photo || '', 
  };

  const [formData, setFormData] = useState(initialFormState);
  const [profileTypes, setProfileTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const fetchProfileTypes = async () => {
      setFetchError(null);
      try {
        const types = await getProfileTypes();
        setProfileTypes(types);
      } catch (err) {
        setFetchError('Profil türleri yüklenirken bir hata oluştu.');
      }
    };

    if (isOpen) {
      fetchProfileTypes();
    }
  }, [isOpen]);


  useEffect(() => {
    if (isUpdating) {
      setFormData({
        ...initialFormState,
        username: profileToEdit.username || '',
        email: profileToEdit.email || '',
        password: '', 
        confirmPassword: '',
        profileTypeId: profileToEdit.profileType?.id?.toString() || '',
        currentPhotoUrl: profileToEdit.photo || '',
      });
    } else {
      setFormData(initialFormState);
    }
    setSubmitError(null);
  }, [profileToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'photo' && files && files.length > 0) {
      setFormData((prev) => ({ ...prev, photo: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitError(null);

    const dataToSend = new FormData();
    dataToSend.append('username', formData.username);
    dataToSend.append('email', formData.email);
    dataToSend.append('profileTypeId', formData.profileTypeId);

    if (formData.password) {
      dataToSend.append('password', formData.password);
      dataToSend.append('confirmPassword', formData.confirmPassword);
    }

    if (formData.photo) {
      dataToSend.append('photo', formData.photo);
    } 

    try {
      if (isUpdating) {
        await api.patch(`/profiles/${profileToEdit.id}`, dataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }, 
        });
      } else {
        await api.post('/profiles', dataToSend, {
           headers: { 'Content-Type': 'multipart/form-data' },
        });
      }

      onSuccess();
    } catch (err) {
      const errorData = err.response?.data?.message;
      const errorMessage = Array.isArray(errorData) ? errorData.join('; ') : errorData || 'Bir hata oluştu.';
      setSubmitError(errorMessage);
      console.error(err.response || err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={isOpen} onClose={onClose} popup size="md">
      <Modal.Header />
      <Modal.Body>
        <div className="space-y-6">
          <h3 className="text-xl font-medium text-green-900 green-600">
            {isUpdating ? 'Profil Güncelle' : 'Yeni Profil Oluştur'}
          </h3>

          {(fetchError || submitError) && (
            <Alert color="failure" onDismiss={() => setSubmitError(null) || setFetchError(null)} className="mt-4">
              <p>{fetchError || submitError}</p>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {}
            <div>
              <Label htmlFor="username" value="Kullanıcı Adı" />
              <TextInput id="username" name="username" value={formData.username} onChange={handleChange} required />
            </div>
            
            {}
            <div>
              <Label htmlFor="email" value="E-posta" />
              <TextInput id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            </div>

            {}
            <div>
              <div className="mb-2 block">
                <Label htmlFor="profileTypeId" value="Profil Tipi" />
              </div>
              <Select id="profileTypeId" name="profileTypeId" value={formData.profileTypeId} onChange={handleChange} required>
                <option value="">Profil Tipi Seçiniz</option>
                {profileTypes.map((type) => (
                  <option key={type.id} value={type.id.toString()}>{type.name} </option>
                ))}
              </Select>
            </div>

            {}
            <div>
              <Label htmlFor="password" value={isUpdating ? 'Şifre (Değiştirmeyecekseniz boş bırakın)' : 'Şifre *'} />
              <TextInput id="password" name="password" type="password" value={formData.password} onChange={handleChange} required={!isUpdating} />
            </div>
            <div>
              <Label htmlFor="confirmPassword" value={isUpdating ? 'Şifre Tekrarı' : 'Şifre Tekrarı *'} />
              <TextInput id="confirmPassword" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={handleChange} required={!isUpdating} />
            </div>

            {}
            <div>
              <Label htmlFor="photo" value="Profil Fotoğrafı" />
              <FileInput id="photo" name="photo" accept="image/*" onChange={handleChange} />
              {isUpdating && formData.currentPhotoUrl && (
                <div className="mt-3">
                  <p className="text-sm mb-1">Mevcut Fotoğraf:</p>
                  <img src={formData.currentPhotoUrl.startsWith('http') ? formData.currentPhotoUrl : `http://localhost:3000${formData.currentPhotoUrl}`} alt="Mevcut Profil Fotoğrafı" className="w-20 h-20 object-cover rounded-full border border-gray-300" />
                </div>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <><Spinner size="sm" className="mr-3" /> Yükleniyor...</> : isUpdating ? 'Profili Güncelle' : 'Profili Oluştur'}
            </Button>
          </form>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default ProfileForm;
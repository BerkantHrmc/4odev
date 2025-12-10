import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Button, 
  Spinner, 
  Alert, 
  TableHead, 
  TableHeadCell, 
  TableBody, 
  TableRow, 
  TableCell 
} from 'flowbite-react';
import api from '../Services/api'; 
import ProfileForm from './ProfileForm'; 

const ProfileList = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProfile, setSelectedProfile] = useState(null); 
  const [isModalOpen, setIsModalOpen] = useState(false); 

 
  const fetchProfiles = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/profiles'); 
      setProfiles(response.data);
    } catch (err) {
      setError('Profiller çekilirken bir hata oluştu. Backend çalışıyor mu????');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };


  const handleDelete = async (id) => {
    if (!window.confirm('Bu profili silmek istediğinizden emin misiniz?')) {
      return;
    }
    try {
      await api.delete(`/profiles/${id}`);
      fetchProfiles(); 
    } catch (err) {
      setError('Profil silinirken bir hata oluştu.');
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);


  const openFormForCreate = () => {
    setSelectedProfile(null); 
    setIsModalOpen(true);
  };

  const openFormForUpdate = (profile) => {
    setSelectedProfile(profile); 
    setIsModalOpen(true);
  };

  const handleFormSubmitSuccess = () => {
    setIsModalOpen(false);
    fetchProfiles();
  };

  if (loading) {
    return (
      <div className="text-center p-8">
        <Spinner size="xl" />
        <p className="mt-2">Profiller yükleniyor...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">👤 Profil Yönetimi</h2>

      {error && (
        <Alert color="failure" onDismiss={() => setError(null)} className="mb-4">
          <p>{error}</p>
        </Alert>
      )}

      <Button color="green"  onClick={openFormForCreate} className="mb-4">
        + Yeni Profil Oluştur
      </Button>

      <ProfileForm 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        profileToEdit={selectedProfile}
        onSuccess={handleFormSubmitSuccess}
      />

      {}
      <div className="overflow-x-auto">
        <Table hoverable>
          <TableHead>
            <TableHeadCell>ID</TableHeadCell>
            <TableHeadCell>Kullanıcı Adı</TableHeadCell>
            <TableHeadCell>E-posta</TableHeadCell>
            {}
            <TableHeadCell>Profil Tipi</TableHeadCell>
            <TableHeadCell>Fotoğraf</TableHeadCell>
            <TableHeadCell>İşlemler</TableHeadCell>
          </TableHead>
          <TableBody className="divide-y">
            {profiles.map((profile) => (
              <TableRow key={profile.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell>{profile.id}</TableCell>
                <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                  {profile.username}
                </TableCell>
                <TableCell>{profile.email}</TableCell>
                {}
                <TableCell>{profile.profileType ? profile.profileType.name : 'Belirtilmemiş'}</TableCell>
                <TableCell>
                  {}
                  {profile.photo && (
                    <img 
                      src={profile.photo.startsWith('http') ? profile.photo : `http://localhost:3000${profile.photo}`} 
                      alt="Profil Foto" 
                      className="w-10 h-10 rounded-full object-cover" 
                    />
                  )}
                </TableCell>
                <TableCell className="flex gap-2">
                  <Button size="xs" onClick={() => openFormForUpdate(profile)}>
                    Güncelle
                  </Button>
                  <Button size="xs" color="failure" onClick={() => handleDelete(profile.id)}>
                    Sil
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {profiles.length === 0 && !loading && <p className="text-center mt-4">Henüz kayıtlı profil bulunmamaktadır.</p>}
    </div>
  );
};

export default ProfileList;
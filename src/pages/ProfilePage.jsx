import axios from "axios";
import { useEffect, useState } from "react";
import Loader from '../helpers/Spinner'
import { Mail, Shield, User } from "lucide-react";
import { Link } from "react-router-dom";
import UpdateUser from "../components/pages/user/UpdateUser";

function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const handleCancelEdit = () => {
    setEditMode(false);
  };

  const handleCancel = () => {
    setEditMode(false);
  };


  const handleUpdate = (updatedUser) => {
    setUser(updatedUser);
    setEditMode(false);
  };
  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:8000/api/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(res => {
      setUser(res.data);
    }).catch(err => {
      console.error(err);
    });
  }, []);

  if (!user) return <Loader style={{ position: 'relative', height: '300px' }} />;

  // return (
  //   <div>
  //     <h1>Profile</h1>
  //     <strong>Role {user && user.role}</strong>
  //     <img width={170} height={170} style={{ borderRadius: 50 }} src={user && user.profile_image_url} />
  //     <p>{user.full_name}</p>
  //     <p>{user.email}</p>
  //   </div>
  // )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl">
        <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700/50 overflow-hidden">
          <div className="relative h-48 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full blur-xl opacity-50"></div>
                <img
                  src={user && `http://localhost:8000/${user.profile_image_url}`}
                  alt={user.full_name}
                  className="relative w-40 h-40 rounded-full border-8 border-slate-800 object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>

          <div className="pt-24 pb-12 px-6 sm:px-12">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
                {user.full_name}
              </h1>
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className={`h-2 w-2 rounded-full ${user.is_active ? 'bg-emerald-400' : 'bg-red-500'}  animate-pulse`}></div>
                <span className="text-slate-400 text-sm font-medium">{user.is_active ? 'Active' : 'Inactive'}</span>
              </div>
            </div>

            <div className="grid gap-4 max-w-2xl mx-auto">
              <div className="group bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 rounded-2xl p-6 border border-slate-600/30 hover:border-slate-500/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-400 mb-1">Email Address</p>
                    <p className="text-lg font-semibold text-white truncate">{user.email}</p>
                  </div>
                </div>
              </div>

              <div className="group bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 rounded-2xl p-6 border border-slate-600/30 hover:border-slate-500/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-400 mb-1">Role</p>
                    <div className="flex items-center gap-2 justify-center">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
                        <span className="text-sm font-bold text-emerald-300 uppercase tracking-wider">
                          {user.role}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="group bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 rounded-2xl p-6 border border-slate-600/30 hover:border-slate-500/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-400 mb-1">Account Status</p>
                    <p className="text-lg font-semibold text-white">Verified Member</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => setEditMode(true)} className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Edit Profile
              </button>
              <button className="px-8 cursor-pointer py-3 bg-slate-700/50 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl border border-slate-600/50 hover:border-slate-500 transition-all duration-300 hover:scale-105">
                <Link to='/settings'>Settings</Link>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-slate-500 text-sm">
            Member since {new Date().getFullYear()}
          </p>
          {editMode &&
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-gradient-to-br from-cyan-100 to-gray-100 p-8 rounded-2xl shadow-lg w-96">
                <UpdateUser  userProp={user} onUpdate={handleUpdate} onCancel={handleCancel} />
              </div>
            </div>}
        </div>

      </div>
    </div>)
}

export default Profile

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Suspense } from 'react';
import Landing from '@/bolt/Landing';
import Dashboard from '@/bolt/pages/Dashboard';
import Report from '@/bolt/pages/Report';
import Signup from '@/bolt/pages/Signup';
import Login from '@/bolt/pages/Login';
import Produit from '@/pages/Produit';
import Aide from '@/pages/Aide';
import MentionsLegales from '@/pages/legal/mentions-legales';
import Cgu from '@/pages/legal/cgu';
import Cgv from '@/pages/legal/cgv';
import Confidentialite from '@/pages/legal/confidentialite';
import Cookies from '@/pages/legal/cookies';
import SousTraitance from '@/pages/legal/sous-traitance';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/produit" element={<Produit />} />
        <Route path="/tarifs" element={<Navigate to="/#tarifs" replace />} />
        <Route path="/aide" element={<Aide />} />
        <Route
          path="/demo"
          element={
            <Suspense fallback={<p role="status" className="p-8 text-center text-sm text-[#525966]">Chargement de la démonstration…</p>}>
              <div className="rc-demo"><Dashboard /></div>
            </Suspense>
          }
        />
        <Route path="/demo/rapport" element={<div className="rc-demo"><Report /></div>} />
        <Route path="/mentions-legales" element={<MentionsLegales />} />
        <Route path="/cgu" element={<Cgu />} />
        <Route path="/cgv" element={<Cgv />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/sous-traitance" element={<SousTraitance />} />
        <Route path="/connexion" element={<Login />} />
        <Route path="/inscription" element={<Signup />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}

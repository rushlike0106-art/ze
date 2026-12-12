/**
 * Stub d'export : le projet réel lit sa configuration depuis l'environnement
 * serveur (voir README, « Réintégration »). Pour la prévisualisation autonome,
 * les drapeaux publics sont simplement actifs.
 */
export const features = {
  emailSending: true,
  stripe: false,
  generativeAi: false,
  scheduler: false,
  supabase: false,
};

export const config = {
  appUrl: '',
};

export type RootStackParamList = {
  Login: undefined;
  MainTabs: { usuario: string };
  PetDetalhes: { petId: string; nomePet: string };
  OngDetalhes: { ondId: string; nomeOng: string };
};

export type TabParamList = {
  Explorar: { usuario: string };
  Favoritos: { usuario: string };
  Perfil: { usuario: string };
  ongs: undefined;
};

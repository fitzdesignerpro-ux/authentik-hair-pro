

// ==================== UTILITAIRES ====================
const getInitials = (prenom: string, nom: string) => {
  return `${prenom.charAt(0)}${nom.charAt(0)}`.toUpperCase();
};

const getAvatarColor = (id: number) => {
  const avatarColors = ['bg-blue-500', 'bg-green-500',
    'bg-orange-500', 'bg-red-500', 'bg-purple-500', 'bg-pink-500'];
  return avatarColors[id % avatarColors.length];
};
// Avatar d'une personne
export const PersonAvatar = ({
  firstName,
  lastName,
  index
}: {
  firstName: string;
  lastName: string;
  index: number;
}) => (
  <div className={`w-12 h-12 ${getAvatarColor(index)} rounded-full flex items-center justify-center`}>
    <span className="text-white font-semibold">
      {getInitials(firstName, lastName)}
    </span>
  </div>
);
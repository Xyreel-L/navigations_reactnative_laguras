export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  isActive: boolean;
  lastMessage: string;
};

// Single source of truth. Passed down as props to Chats list, People list,
// and the Chat detail screen instead of duplicating data in every screen.
export const doctors: Doctor[] = [
  {
    id: 'calvin-placio',
    name: 'Doc Calvin Placio',
    specialization: 'Cardiologist',
    isActive: true,
    lastMessage: 'Ayan, mas mabuti para mabilis natin ma-finalize...',
  },
  {
    id: 'harrold-chaps',
    name: 'Doc Harrold Chaps',
    specialization: 'Pediatrician',
    isActive: true,
    lastMessage: 'Sige, i-send mo na lang sa email ko yung draft.',
  },
  {
    id: 'oliver',
    name: 'Doc Oliver Hernandez',
    specialization: 'General Physician',
    isActive: true,
    lastMessage: 'Naka-leave ako bukas, sa Huwebes na natin ituloy.',
  },
  {
    id: 'maria-santos',
    name: 'Dr. Maria Santos',
    specialization: 'Dermatologist',
    isActive: true,
    lastMessage: 'uki',
  },
  {
    id: 'arnel-mendoza',
    name: 'Dr. Arnel Mendoza',
    specialization: 'Neurologist',
    isActive: true,
    lastMessage: 'Thankz',
  },
];

export type ChatMessage = {
  id: string;
  text: string;
  fromMe: boolean;
};

// Seed conversation for the demo chat screen (Doc Calvin Placio thread).
export const seedConversation: ChatMessage[] = [
  {
    id: 'm1',
    text: 'Hello Doc! Magtatanong lang po sana ako tungkol sa schedule niyo.',
    fromMe: true,
  },
  {
    id: 'm2',
    text: 'Good day! Libre ako mamayang 2:00 PM onwards.',
    fromMe: false,
  },
  {
    id: 'm3',
    text: 'Sige po Doc, copy po. Meeting tayo mamaya ah.',
    fromMe: true,
  },
  {
    id: 'm4',
    text: 'See you later!',
    fromMe: false,
  },
];
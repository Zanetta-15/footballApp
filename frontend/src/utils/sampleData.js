// This file contains sample data - in a real app, this would come from an API

// Base data arrays (should not be mutated directly)
export const baseTeams = [
  {
    id: 1,
    name: "Blue Stars",
    shortName: "BLS",
    founded: 1995,
    stadium: "Star Arena",
    manager: "John Smith",
    logo: "🔵"
  },
  {
    id: 2,
    name: "Red Warriors",
    shortName: "RWR",
    founded: 1988,
    stadium: "Warrior Ground",
    manager: "Mike Johnson",
    logo: "🔴"
  },
  {
    id: 3,
    name: "Green Giants",
    shortName: "GGT",
    founded: 2001,
    stadium: "Giant Park",
    manager: "Sarah Wilson",
    logo: "🟢"
  },
  {
    id: 4,
    name: "Yellow Falcons",
    shortName: "YFW",
    founded: 1992,
    stadium: "Falcon Nest",
    manager: "David Brown",
    logo: "🟡"
  }
];

export const basePlayers = [
  { id: 1, name: "James Wilson", position: "Forward", teamId: 1, goals: 12 },
  { id: 2, name: "Robert Taylor", position: "Midfielder", teamId: 1, goals: 5 },
  { id: 3, name: "Michael Chen", position: "Goalkeeper", teamId: 1, goals: 0 },
  { id: 4, name: "William Martinez", position: "Forward", teamId: 2, goals: 9 },
  { id: 5, name: "David Kim", position: "Defender", teamId: 2, goals: 2 },
  { id: 6, name: "Richard Lee", position: "Midfielder", teamId: 3, goals: 7 },
  { id: 7, name: "Thomas Moore", position: "Forward", teamId: 3, goals: 10 },
  { id: 8, name: "Charles Davis", position: "Goalkeeper", teamId: 4, goals: 0 },
  { id: 9, name: "Joseph Anderson", position: "Midfielder", teamId: 4, goals: 4 }
];

export const baseFixtures = [
  {
    id: 1,
    homeTeamId: 1,
    awayTeamId: 2,
    date: "2023-10-15",
    time: "15:00",
    venue: "Star Arena",
    status: "completed",
    score: "2-1"
  },
  {
    id: 2,
    homeTeamId: 3,
    awayTeamId: 4,
    date: "2023-10-16",
    time: "18:30",
    venue: "Giant Park",
    status: "completed",
    score: "1-1"
  },
  {
    id: 3,
    homeTeamId: 2,
    awayTeamId: 3,
    date: "2023-10-22",
    time: "14:00",
    venue: "Warrior Ground",
    status: "scheduled"
  },
  {
    id: 4,
    homeTeamId: 4,
    awayTeamId: 1,
    date: "2023-10-23",
    time: "16:00",
    venue: "Falcon Nest",
    status: "scheduled"
  }
];

export const baseNews = [
  {
    id: 1,
    title: "Blue Stars Secure Important Victory",
    date: "2023-10-16",
    content: "The Blue Stars managed to secure a crucial 2-1 victory against the Red Warriors in a thrilling match at Star Arena.",
    image: "📰"
  },
  {
    id: 2,
    title: "League Announces New Sponsorship Deal",
    date: "2023-10-10",
    content: "The Football League has signed a new multi-year sponsorship agreement with a major sports brand.",
    image: "💰"
  },
  {
    id: 3,
    title: "Player of the Month Award",
    date: "2023-10-05",
    content: "James Wilson from Blue Stars has been named Player of the Month after scoring 5 goals in September.",
    image: "🏆"
  }
];

// Helper function to get deep copies of the base data
export const getSampleData = () => ({
  teams: JSON.parse(JSON.stringify(baseTeams)),
  players: JSON.parse(JSON.stringify(basePlayers)),
  fixtures: JSON.parse(JSON.stringify(baseFixtures)),
  news: JSON.parse(JSON.stringify(baseNews))
});

// Default exports for backward compatibility
export const teams = baseTeams;
export const players = basePlayers;
export const fixtures = baseFixtures;
export const news = baseNews;
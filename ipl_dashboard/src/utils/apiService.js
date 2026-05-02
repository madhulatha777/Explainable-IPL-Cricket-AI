// This service handles fetching live data from a cricket API
// It falls back to a mock live stream if API fails or no live matches are found

const API_KEY = import.meta.env.VITE_CRICKET_API_KEY;
const API_URL = 'https://api.cricapi.com/v1/currentMatches';

// State for our mock fallback to simulate a progressing match
let mockBalls = 0;
let mockScore = 45;
let mockWickets = 1;

export const fetchLiveMatchData = async () => {
  try {
    if (!API_KEY) {
      console.warn("No API key provided. Using mock live data stream.");
      return generateMockData();
    }

    const response = await fetch(`${API_URL}?apikey=${API_KEY}&offset=0`);
    const data = await response.json();

    if (data.status !== "success" || !data.data) {
      throw new Error("API response unsuccessful");
    }

    // Filter for an active IPL match (or any T20 for demonstration)
    const liveMatch = data.data.find(m => 
      m.matchStarted && 
      !m.matchEnded && 
      (m.name.includes("IPL") || m.name.includes("T20"))
    );

    if (!liveMatch || !liveMatch.score || liveMatch.score.length === 0) {
      console.warn("No live IPL/T20 matches found. Using mock data.");
      return generateMockData();
    }

    // Parse the API data
    const currentInnings = liveMatch.score[liveMatch.score.length - 1]; // e.g. { r: 145, w: 3, o: 15.2, inning: "Team B Inning 1" }
    
    // Some APIs give overs as float (15.2), we need to convert to balls
    const overParts = currentInnings.o.toString().split('.');
    const completedOvers = parseInt(overParts[0] || 0);
    const extraBalls = parseInt(overParts[1] || 0);
    const totalBalls = (completedOvers * 6) + extraBalls;

    const targetScore = liveMatch.score.length > 1 ? liveMatch.score[0].r + 1 : 185; // Target or default 185

    return {
      success: true,
      data: {
        teamName: currentInnings.inning.replace(" Inning 1", "").replace(" Inning 2", ""),
        score: currentInnings.r,
        wickets: currentInnings.w,
        balls: totalBalls,
        target: targetScore,
        rawOvers: currentInnings.o,
        matchStatus: liveMatch.status,
        teams: liveMatch.teams
      }
    };

  } catch (error) {
    console.error("Error fetching live match data:", error);
    // Fallback to mock data on error
    return generateMockData();
  }
};

const generateMockData = () => {
  // Simulate match progression every 10-15 seconds
  mockBalls += 1;
  const rand = Math.random();
  let runsThisBall = 0;
  let isWicket = false;

  if (rand < 0.05) isWicket = true;
  else if (rand < 0.4) runsThisBall = 0;
  else if (rand < 0.7) runsThisBall = 1;
  else if (rand < 0.8) runsThisBall = 2;
  else if (rand < 0.9) runsThisBall = 4;
  else runsThisBall = 6;

  mockScore += runsThisBall;
  if (isWicket) mockWickets += 1;

  if (mockWickets > 10) mockWickets = 10;
  if (mockBalls > 120) mockBalls = 120;

  const target = 185;

  return {
    success: true,
    data: {
      teamName: "Royal Challengers",
      score: mockScore,
      wickets: mockWickets,
      balls: mockBalls,
      target: target,
      rawOvers: `${Math.floor(mockBalls/6)}.${mockBalls%6}`,
      matchStatus: "Live match in progress",
      teams: ["Chennai Super Kings", "Royal Challengers"],
      lastBall: { runs: runsThisBall, isWicket }
    }
  };
};

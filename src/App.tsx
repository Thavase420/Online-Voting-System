import React, { useState, useEffect } from 'react';
import { 
  Vote, 
  Users, 
  PlusCircle, 
  Trash2, 
  LogOut, 
  UserCircle, 
  Trophy, 
  Lock, 
  ChevronLeft, 
  BarChart3,
  XCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Types and Interfaces
interface Voter {
  id: string;
  cardNumber: string;
  name: string;
  password: string;
  status: 'Active' | 'Voted';
}

interface Candidate {
  id: string;
  name: string;
  votes: number;
}

interface VoteRecord {
  id: string;
  cardNumber: string;
  name: string;
  candidate: string;
  date: string;
  time: string;
}

const App = () => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<'loading' | 'home' | 'voterLogin' | 'vote' | 'adminLogin' | 'adminDashboard' | 'citizenList' | 'addCitizen' | 'result'>('loading');
  
  // Database State (Simulated)
  const [voters, setVoters] = useState<Voter[]>([
    { id: '1', cardNumber: '01', name: 'Arun', password: '1234', status: 'Active' },
    { id: '2', cardNumber: '02', name: 'Priya', password: '5678', status: 'Active' },
    { id: '3', cardNumber: '03', name: 'Karthik', password: '4321', status: 'Active' },
  ]);

  const [candidates, setCandidates] = useState<Candidate[]>([
    { id: '1', name: 'Sakthi', votes: 0 },
    { id: '2', name: 'Kamlesh', votes: 0 },
    { id: '3', name: 'Selva', votes: 0 },
  ]);

  const [voteLogs, setVoteLogs] = useState<VoteRecord[]>([]);
  const [currentUser, setCurrentUser] = useState<Voter | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Loading Screen Effect
  useEffect(() => {
    if (currentPage === 'loading') {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setCurrentPage('home'), 500);
            return 100;
          }
          return prev + 1;
        });
      }, 30); // ~3-4 seconds total
      return () => clearInterval(interval);
    }
  }, [currentPage]);

  // Actions
  const handleVoterLogin = (cardNumber: string, password: string) => {
    const voter = voters.find(v => v.cardNumber === cardNumber && v.password === password);
    if (voter) {
      if (voter.status === 'Voted') {
        alert("You have already voted.");
      } else {
        setCurrentUser(voter);
        setCurrentPage('vote');
      }
    } else {
      alert("Invalid Card Number or Password.");
    }
  };

  const handleAdminLogin = (user: string, pass: string) => {
    if (user === 'admin' && pass === 'admin@123') {
      setCurrentPage('adminDashboard');
    } else {
      alert("Invalid Credentials");
    }
  };

  const castVote = (candidateName: string) => {
    if (!currentUser) return;

    // Update Voter Status
    setVoters(voters.map(v => v.id === currentUser.id ? { ...v, status: 'Voted' } : v));

    // Update Candidate Vote Count
    setCandidates(candidates.map(c => c.name === candidateName ? { ...c, votes: c.votes + 1 } : c));

    // Record Vote
    const now = new Date();
    const newLog: VoteRecord = {
      id: Math.random().toString(36).substr(2, 9),
      cardNumber: currentUser.cardNumber,
      name: currentUser.name,
      candidate: candidateName,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString(),
    };
    setVoteLogs([...voteLogs, newLog]);

    alert("Vote submitted successfully!");
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const addVoter = (cardNumber: string, name: string, pass: string) => {
    if (voters.some(v => v.cardNumber === cardNumber)) {
      alert("Card Number already exists!");
      return;
    }
    const newVoter: Voter = {
      id: Math.random().toString(36).substr(2, 9),
      cardNumber,
      name,
      password: pass,
      status: 'Active',
    };
    setVoters([...voters, newVoter]);
    alert("Voter added successfully!");
    setCurrentPage('citizenList');
  };

  const removeVoter = (id: string) => {
    setVoters(voters.filter(v => v.id !== id));
  };

  // Helper Components
  const PageWrapper = ({ children, title }: { children: React.ReactNode, title?: string }) => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl p-8 mb-8">
        {title && <h2 className="text-3xl font-bold text-center text-white mb-8 drop-shadow-md">{title}</h2>}
        {children}
      </div>
    </motion.div>
  );

  const IndianFlag = () => (
    <div className="flex flex-col w-12 h-8 border border-white/20 shadow-md">
      <div className="bg-[#FF9933] flex-1"></div>
      <div className="bg-white flex-1 flex items-center justify-center">
        <div className="w-2 h-2 border-[1px] border-blue-900 rounded-full flex items-center justify-center">
          <div className="w-0.5 h-0.5 bg-blue-900 rounded-full"></div>
        </div>
      </div>
      <div className="bg-[#138808] flex-1"></div>
    </div>
  );

  const Header = () => (
    <div className="w-full max-w-4xl mx-auto flex items-center justify-between p-6 mb-8">
      <div className="flex items-center gap-4">
        <IndianFlag />
        <div>
          <h1 className="text-2xl font-bold text-white tracking-widest uppercase">Online Voting System</h1>
          <div className="h-0.5 bg-gradient-to-r from-orange-400 via-white to-green-500 w-full mt-1"></div>
        </div>
      </div>
      <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
        <Vote className="text-white w-8 h-8" />
      </div>
    </div>
  );

  const Button = ({ onClick, children, className, icon: Icon }: any) => (
    <button 
      onClick={onClick}
      className={`relative flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-white shadow-lg transform transition-all hover:scale-105 active:scale-95 ${className}`}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-700 to-pink-600 flex flex-col items-center justify-center p-4 overflow-x-hidden">
      {/* Background Orbs */}
      <div className="fixed top-20 left-20 w-64 h-64 bg-pink-500/30 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="fixed bottom-20 right-20 w-96 h-96 bg-blue-500/30 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <AnimatePresence mode="wait">
        {/* LOADING SCREEN */}
        {currentPage === 'loading' && (
          <motion.div 
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center text-center"
          >
            <div className="mb-10 scale-150">
              <IndianFlag />
            </div>
            <h1 className="text-4xl font-extrabold text-white mb-2 tracking-widest drop-shadow-lg">ONLINE VOTING SYSTEM</h1>
            <p className="text-white/80 mb-8 font-medium italic">Loading Online Voting System...</p>
            <div className="w-80 h-3 bg-black/30 rounded-full overflow-hidden border border-white/20">
              <motion.div 
                className="h-full bg-gradient-to-r from-orange-500 via-white to-green-500 shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${loadingProgress}%` }}
              />
            </div>
            <div className="mt-4 text-white font-mono text-xl">{loadingProgress}%</div>
          </motion.div>
        )}

        {/* HOME PAGE */}
        {currentPage === 'home' && (
          <div key="home" className="w-full">
            <Header />
            <PageWrapper>
              <div className="text-center mb-10">
                <h2 className="text-4xl font-black text-white mb-2 drop-shadow-md">WELCOME</h2>
                <p className="text-white/70 italic">Cast your vote online securely and easily</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Button 
                  onClick={() => setCurrentPage('voterLogin')} 
                  className="bg-gradient-to-br from-orange-500 to-orange-600"
                  icon={UserCircle}
                >
                  Voter Login
                </Button>
                <Button 
                  onClick={() => setCurrentPage('adminLogin')} 
                  className="bg-gradient-to-br from-blue-500 to-blue-600"
                  icon={Lock}
                >
                  Admin Login
                </Button>
                <Button 
                  onClick={() => setCurrentPage('result')} 
                  className="bg-gradient-to-br from-green-500 to-green-600 md:col-span-2"
                  icon={BarChart3}
                >
                  View Result
                </Button>
                <Button 
                  onClick={() => { if(confirm("Are you sure you want to exit?")) window.close() }} 
                  className="bg-gradient-to-br from-red-500 to-red-600 md:col-span-2"
                  icon={XCircle}
                >
                  Exit
                </Button>
              </div>
            </PageWrapper>
          </div>
        )}

        {/* VOTER LOGIN PAGE */}
        {currentPage === 'voterLogin' && (
          <div key="voterLogin" className="w-full">
            <Header />
            <PageWrapper title="Voter Login">
              <form onSubmit={(e) => {
                e.preventDefault();
                const target = e.target as any;
                handleVoterLogin(target.card.value, target.pass.value);
              }} className="space-y-6">
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-2 ml-1">Card Number</label>
                  <input name="card" type="text" className="w-full bg-white/10 border border-white/30 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder-white/30" placeholder="e.g., 01" required />
                </div>
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-2 ml-1">Password</label>
                  <input name="pass" type="password" className="w-full bg-white/10 border border-white/30 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder-white/30" placeholder="••••••••" required />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button type="submit" className="bg-gradient-to-br from-blue-500 to-indigo-600">Login</Button>
                  <Button onClick={() => setCurrentPage('home')} className="bg-gradient-to-br from-red-500 to-red-600">Back</Button>
                </div>
              </form>
            </PageWrapper>
          </div>
        )}

        {/* VOTE PAGE */}
        {currentPage === 'vote' && currentUser && (
          <div key="vote" className="w-full">
            <Header />
            <PageWrapper title="Cast Your Vote">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8">
                <p className="text-white/60 text-sm">Voter Details</p>
                <p className="text-white font-bold text-xl">Card Number: {currentUser.cardNumber}</p>
                <p className="text-white font-bold text-xl">Name: {currentUser.name}</p>
              </div>

              <div className="mb-8">
                <h3 className="text-white font-semibold text-lg mb-4 ml-1">Select Your Candidate:</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const target = e.target as any;
                  if (target.candidate.value) castVote(target.candidate.value);
                  else alert("Please select a candidate");
                }} className="space-y-4">
                  {candidates.map(candidate => (
                    <label key={candidate.id} className="flex items-center gap-4 bg-white/10 border border-white/20 p-4 rounded-xl cursor-pointer hover:bg-white/20 transition-all group">
                      <input type="radio" name="candidate" value={candidate.name} className="w-6 h-6 accent-orange-500" />
                      <span className="text-white text-lg font-medium group-hover:pl-2 transition-all">{candidate.name}</span>
                    </label>
                  ))}
                  <div className="grid grid-cols-2 gap-4 pt-6">
                    <Button type="submit" className="bg-gradient-to-br from-orange-500 to-orange-600">Submit Vote</Button>
                    <Button onClick={() => setCurrentPage('home')} className="bg-gradient-to-br from-red-500 to-red-600">Back</Button>
                  </div>
                </form>
              </div>
            </PageWrapper>
          </div>
        )}

        {/* ADMIN LOGIN PAGE */}
        {currentPage === 'adminLogin' && (
          <div key="adminLogin" className="w-full">
            <Header />
            <PageWrapper title="Admin Login">
              <form onSubmit={(e) => {
                e.preventDefault();
                const target = e.target as any;
                handleAdminLogin(target.user.value, target.pass.value);
              }} className="space-y-6">
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-2 ml-1">Username</label>
                  <input name="user" type="text" className="w-full bg-white/10 border border-white/30 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-white/30" placeholder="admin" required />
                </div>
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-2 ml-1">Password</label>
                  <input name="pass" type="password" className="w-full bg-white/10 border border-white/30 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-white/30" placeholder="••••••••" required />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button type="submit" className="bg-gradient-to-br from-blue-500 to-blue-600">Login</Button>
                  <Button onClick={() => setCurrentPage('home')} className="bg-gradient-to-br from-red-500 to-red-600">Back</Button>
                </div>
              </form>
            </PageWrapper>
          </div>
        )}

        {/* ADMIN DASHBOARD */}
        {currentPage === 'adminDashboard' && (
          <div key="adminDashboard" className="w-full">
            <Header />
            <PageWrapper title="Admin Dashboard">
              <div className="grid grid-cols-1 gap-6">
                <Button onClick={() => setCurrentPage('addCitizen')} className="bg-gradient-to-br from-orange-500 to-orange-600" icon={PlusCircle}>Add Citizen</Button>
                <Button onClick={() => setCurrentPage('citizenList')} className="bg-gradient-to-br from-blue-500 to-blue-600" icon={Users}>View Citizens</Button>
                <Button onClick={() => setCurrentPage('home')} className="bg-gradient-to-br from-red-500 to-red-600" icon={LogOut}>Logout</Button>
              </div>
            </PageWrapper>
          </div>
        )}

        {/* ADD CITIZEN PAGE */}
        {currentPage === 'addCitizen' && (
          <div key="addCitizen" className="w-full">
            <Header />
            <PageWrapper title="Add New Citizen">
              <form onSubmit={(e) => {
                e.preventDefault();
                const target = e.target as any;
                addVoter(target.card.value, target.name.value, target.pass.value);
              }} className="space-y-5">
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-1">Card Number</label>
                  <input name="card" type="text" className="w-full bg-white/10 border border-white/30 rounded-xl py-2 px-4 text-white" placeholder="04" required />
                </div>
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-1">Full Name</label>
                  <input name="name" type="text" className="w-full bg-white/10 border border-white/30 rounded-xl py-2 px-4 text-white" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-white/90 text-sm font-bold mb-1">Password</label>
                  <input name="pass" type="password" className="w-full bg-white/10 border border-white/30 rounded-xl py-2 px-4 text-white" placeholder="••••••••" required />
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <Button type="submit" className="bg-green-600">Save Citizen</Button>
                  <Button onClick={() => setCurrentPage('adminDashboard')} className="bg-red-600">Back</Button>
                </div>
              </form>
            </PageWrapper>
          </div>
        )}

        {/* CITIZENS LIST PAGE */}
        {currentPage === 'citizenList' && (
          <div key="citizenList" className="w-full max-w-4xl mx-auto">
            <Header />
            <PageWrapper title="Citizens Registry">
              <div className="overflow-x-auto">
                <table className="w-full text-white text-left">
                  <thead className="border-b border-white/20">
                    <tr>
                      <th className="p-4">Card No</th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Password</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {voters.map(v => (
                      <tr key={v.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 font-mono">{v.cardNumber}</td>
                        <td className="p-4 font-bold">{v.name}</td>
                        <td className="p-4 font-mono text-white/50">{v.password}</td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold ${v.status === 'Voted' ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
                            {v.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button onClick={() => removeVoter(v.id)} className="text-red-400 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-500/10">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-8 flex justify-center">
                <Button onClick={() => setCurrentPage('adminDashboard')} className="bg-blue-600 min-w-[200px]" icon={ChevronLeft}>Back to Dashboard</Button>
              </div>
            </PageWrapper>
          </div>
        )}

        {/* RESULT PAGE */}
        {currentPage === 'result' && (
          <div key="result" className="w-full max-w-5xl mx-auto">
            <Header />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Stats Card */}
              <PageWrapper title="Election Statistics">
                <div className="space-y-8">
                  {candidates.map(candidate => {
                    const totalVotes = candidates.reduce((acc, c) => acc + c.votes, 0);
                    const percentage = totalVotes === 0 ? 0 : Math.round((candidate.votes / totalVotes) * 100);
                    const isWinner = totalVotes > 0 && candidate.votes === Math.max(...candidates.map(c => c.votes));

                    return (
                      <div key={candidate.id} className="relative">
                        <div className="flex justify-between items-end mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-bold text-xl">{candidate.name}</span>
                            {isWinner && <Trophy className="w-5 h-5 text-yellow-400" />}
                          </div>
                          <span className="text-white/80 font-mono">{candidate.votes} Votes ({percentage}%)</span>
                        </div>
                        <div className="w-full h-4 bg-black/20 rounded-full overflow-hidden border border-white/10">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            className={`h-full bg-gradient-to-r ${isWinner ? 'from-yellow-400 to-orange-500' : 'from-blue-400 to-indigo-500'}`}
                          />
                        </div>
                      </div>
                    );
                  })}

                  <div className="mt-12 bg-white/10 rounded-2xl p-6 border-2 border-yellow-400/50 text-center">
                    <h3 className="text-white text-lg font-bold mb-2 uppercase tracking-widest">Election Winner</h3>
                    {candidates.reduce((acc, c) => acc + c.votes, 0) > 0 ? (
                      <div className="text-4xl font-black text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                        {candidates.reduce((a, b) => (a.votes > b.votes ? a : b)).name}
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-white/50 italic">No votes cast yet</div>
                    )}
                  </div>
                </div>
              </PageWrapper>

              {/* Log Table */}
              <PageWrapper title="Vote Records">
                <div className="overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                  <table className="w-full text-white text-left text-xs sm:text-sm">
                    <thead className="border-b border-white/20 sticky top-0 bg-indigo-800/80 backdrop-blur-md">
                      <tr>
                        <th className="p-3">Card</th>
                        <th className="p-3">Voter</th>
                        <th className="p-3">Candidate</th>
                        <th className="p-3">Date</th>
                        <th className="p-3">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {voteLogs.length > 0 ? (
                        voteLogs.map(log => (
                          <tr key={log.id}>
                            <td className="p-3 font-mono">{log.cardNumber}</td>
                            <td className="p-3">{log.name}</td>
                            <td className="p-3 font-bold text-orange-400">{log.candidate}</td>
                            <td className="p-3 text-xs opacity-60">{log.date}</td>
                            <td className="p-3 text-xs opacity-60">{log.time}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="p-8 text-center text-white/40 italic">No records found</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </PageWrapper>
            </div>
            <div className="mt-8 flex justify-center">
              <Button onClick={() => setCurrentPage('home')} className="bg-red-600 min-w-[200px]" icon={ChevronLeft}>Back Home</Button>
            </div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
  );
};

export default App;

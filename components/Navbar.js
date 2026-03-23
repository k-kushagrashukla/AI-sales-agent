export default function Navbar() {
  return (
    <div className="flex justify-between p-4 shadow-md">
      <h1 className="font-bold text-xl">AI Qualifier</h1>
      <a href="/dashboard" className="text-blue-500">Dashboard</a>
    </div>
  );
}
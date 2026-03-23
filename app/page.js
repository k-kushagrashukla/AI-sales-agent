import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <div>
      <Navbar />
      <div className="text-center mt-20">
        <h1 className="text-4xl font-bold">AI Sales Agent</h1>
        <p className="mt-4">Talk to users and classify them as hot or cold leads.</p>
        <a href="/dashboard" className="mt-6 inline-block bg-black text-white px-6 py-2 rounded">Get Started</a>
      </div>
    </div>
  );
}
import ConnectWallet from "@/components/ConnectWallet";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">

      <div className="text-center space-y-8">

        <div>

          <h1 className="text-5xl font-bold">
            MediChain
          </h1>

          <p className="text-gray-600 mt-4">
            Blockchain-based Medical Record Management System
          </p>

        </div>

        <ConnectWallet />

      </div>

    </main>
  );
}
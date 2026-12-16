export default function Header({ img }) {
  return (
    <header className="bg-slate-900 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <img
          src={img}
          alt="Logo SmartStage"
          className="h-14 w-14 rounded-xl bg-white/10 object-contain p-1.5"
        />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">SmartStage</h1>
          <p className="text-sm text-slate-300">
            Découvrez et gérez vos opportunités de stage
          </p>
        </div>
      </div>
    </header>
  );
}

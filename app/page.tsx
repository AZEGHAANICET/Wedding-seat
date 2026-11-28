"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search, Users, CheckCircle2, Armchair, RotateCcw, Download,
  Upload, UserCheck, UserRound, Check, X, ChevronRight, Heart,
  AlertTriangle, PartyPopper, Clock3
} from "lucide-react";
import { INITIAL_GUESTS, GROUP_IDS } from "@/data/guests";
import { downloadBackup, EMPTY_STATE, loadState, readBackup, saveState } from "@/lib/storage";
import type { Guest, PersistedState } from "@/types/guest";

type Filter = "all" | "pending" | "arrived";

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export default function Home() {
  const [state, setState] = useState<PersistedState>(EMPTY_STATE);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  const [showReset, setShowReset] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setState(loadState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try { saveState(state); }
      catch { setNotice("Stockage indisponible : exporte une sauvegarde avant de continuer."); }
    }
  }, [state, ready]);

  const total = INITIAL_GUESTS.length;
  const arrivedIds = Object.keys(state.checkIns);
  const arrived = arrivedIds.length;
  const remaining = total - arrived;
  const progress = total ? Math.round((arrived / total) * 100) : 0;

  const visibleGuests = useMemo(() => {
    const q = normalize(query);
    return INITIAL_GUESTS.filter((guest) => {
      const matchesQuery = !q || normalize(`${guest.name} ${guest.groupId}`).includes(q);
      const isArrived = Boolean(state.checkIns[guest.id]);
      const matchesFilter = filter === "all" || (filter === "arrived" ? isArrived : !isArrived);
      const matchesGroup = selectedGroup === null || guest.groupId === selectedGroup;
      return matchesQuery && matchesFilter && matchesGroup;
    });
  }, [query, filter, selectedGroup, state.checkIns]);

  const groupStats = useMemo(() => GROUP_IDS.map((groupId) => {
    const guests = INITIAL_GUESTS.filter((g) => g.groupId === groupId);
    const checked = guests.filter((g) => Boolean(state.checkIns[g.id])).length;
    return { groupId, total: guests.length, arrived: checked };
  }), [state.checkIns]);

  function toggleGuest(guestId: string) {
    setState((current) => {
      const checkIns = { ...current.checkIns };
      if (checkIns[guestId]) delete checkIns[guestId];
      else checkIns[guestId] = { checkedInAt: new Date().toISOString() };
      return { ...current, checkIns };
    });
  }

  function toggleHousehold(guest: Guest) {
    if (!guest.householdId) return;
    const household = INITIAL_GUESTS.filter((g) => g.householdId === guest.householdId);
    const allArrived = household.every((g) => Boolean(state.checkIns[g.id]));
    setState((current) => {
      const checkIns = { ...current.checkIns };
      for (const member of household) {
        if (allArrived) delete checkIns[member.id];
        else checkIns[member.id] = { checkedInAt: new Date().toISOString() };
      }
      return { ...current, checkIns };
    });
  }

  function resetAll() {
    setState(EMPTY_STATE);
    setShowReset(false);
    setNotice("Toutes les arrivées ont été réinitialisées.");
  }

  async function importFile(file?: File) {
    if (!file) return;
    try {
      const restored = await readBackup(file);
      const validIds = new Set(INITIAL_GUESTS.map((g) => g.id));
      const safeCheckIns = Object.fromEntries(
        Object.entries(restored.checkIns).filter(([id]) => validIds.has(id))
      );
      setState({ version: 1, checkIns: safeCheckIns });
      setNotice("Sauvegarde restaurée avec succès.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Impossible de lire ce fichier.");
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  const groupedResults = useMemo(() => {
    const map = new Map<number, Guest[]>();
    for (const guest of visibleGuests) {
      const list = map.get(guest.groupId) ?? [];
      list.push(guest);
      map.set(guest.groupId, list);
    }
    return [...map.entries()].sort(([a], [b]) => a - b);
  }, [visibleGuests]);

  return (
    <main className="min-h-screen pb-12">
      <header className="border-b border-[#e9e9e2] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#315c45] text-white">
              <Heart size={21} />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#758174]">Réception</p>
              <h1 className="text-lg font-bold tracking-tight">Wedding Seat Manager</h1>
            </div>
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-[#f4f6f1] px-3 py-2 text-xs font-medium text-[#536455] sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Mode accueil · 16 groupes
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-[#718071]">Tableau de bord</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Accueil des invités</h2>
            <p className="mt-2 text-sm text-[#747b72]">Recherche un invité, retrouve son groupe et confirme son arrivée.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => downloadBackup(state)} className="inline-flex items-center gap-2 rounded-xl border border-[#dedfd7] bg-white px-3.5 py-2.5 text-sm font-semibold hover:bg-[#f7f8f4]">
              <Download size={16} /> Exporter
            </button>
            <button onClick={() => fileInput.current?.click()} className="inline-flex items-center gap-2 rounded-xl border border-[#dedfd7] bg-white px-3.5 py-2.5 text-sm font-semibold hover:bg-[#f7f8f4]">
              <Upload size={16} /> Importer
            </button>
            <input ref={fileInput} type="file" accept="application/json,.json" className="hidden" onChange={(e) => importFile(e.target.files?.[0])} />
          </div>
        </div>

        {notice && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-[#d9e7dc] bg-[#eff6f0] px-4 py-3 text-sm text-[#315c45]">
            <span>{notice}</span>
            <button onClick={() => setNotice("")} aria-label="Fermer"><X size={16} /></button>
          </div>
        )}

        <section className="mb-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={<Users size={19} />} label="Invités prévus" value={total} detail="Sur les 16 groupes" />
          <StatCard icon={<UserCheck size={19} />} label="Invités arrivés" value={arrived} detail={`${progress}% de l'effectif`} accent />
          <StatCard icon={<Clock3 size={19} />} label="Encore attendus" value={remaining} detail="Pas encore enregistrés" />
          <StatCard icon={<Armchair size={19} />} label="Groupes" value="16" detail={`${groupStats.reduce((n, g) => n + (g.arrived === g.total ? 1 : 0), 0)} groupes complets`} />
        </section>

        <section className="mb-7 rounded-2xl border border-[#e9e9e2] bg-white p-5 shadow-sm md:p-6">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="font-bold">Progression des arrivées</h3>
              <p className="mt-1 text-xs text-[#81877e]">{arrived} sur {total} personnes enregistrées</p>
            </div>
            <span className="text-2xl font-bold text-[#315c45]">{progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-[#edf0e9]">
            <div className="h-full rounded-full bg-[#477858] transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </section>

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_330px]">
          <section className="min-w-0">
            <div className="mb-4">
              <h3 className="text-xl font-bold">Trouver un invité</h3>
              <p className="mt-1 text-sm text-[#747b72]">Les résultats affichent tous les invités correspondant à ta recherche.</p>
            </div>
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8a9187]" size={19} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex. : Patricia, Mike, NKP..."
                className="h-14 w-full rounded-2xl border border-[#dfe2d9] bg-white pl-12 pr-4 text-base outline-none transition focus:border-[#78977e] focus:ring-4 focus:ring-[#315c45]/10"
              />
              {query && <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#718071]">Effacer</button>}
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              <FilterButton active={filter === "all"} onClick={() => setFilter("all")}>Tous ({total})</FilterButton>
              <FilterButton active={filter === "pending"} onClick={() => setFilter("pending")}>À accueillir ({remaining})</FilterButton>
              <FilterButton active={filter === "arrived"} onClick={() => setFilter("arrived")}>Déjà arrivés ({arrived})</FilterButton>
              {selectedGroup !== null && (
                <button onClick={() => setSelectedGroup(null)} className="rounded-full bg-[#315c45] px-3.5 py-2 text-xs font-semibold text-white">
                  Groupe {selectedGroup} <X className="ml-1 inline" size={13} />
                </button>
              )}
            </div>

            <div className="space-y-4">
              {groupedResults.map(([groupId, guests]) => {
                const groupTotal = INITIAL_GUESTS.filter((g) => g.groupId === groupId).length;
                const groupArrived = INITIAL_GUESTS.filter((g) => g.groupId === groupId && state.checkIns[g.id]).length;
                return (
                  <div key={groupId} className="overflow-hidden rounded-2xl border border-[#e5e7df] bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#eff0eb] bg-[#fbfcf9] px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf2ec] text-sm font-bold text-[#315c45]">{groupId}</div>
                        <div>
                          <h4 className="font-bold">Groupe {groupId}</h4>
                          <p className="text-xs text-[#858b81]">{groupArrived}/{groupTotal} arrivés · {groupTotal} personnes</p>
                        </div>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${groupArrived === groupTotal ? "bg-[#eaf2ec] text-[#315c45]" : "bg-[#f2f3ef] text-[#687166]"}`}>
                        {groupArrived === groupTotal ? "Complet" : `${groupTotal - groupArrived} attendu(s)`}
                      </span>
                    </div>
                    <div className="divide-y divide-[#f0f1ec]">
                      {guests.map((guest) => {
                        const isArrived = Boolean(state.checkIns[guest.id]);
                        const household = guest.householdId ? INITIAL_GUESTS.filter((g) => g.householdId === guest.householdId) : [];
                        const householdArrived = household.length > 0 && household.every((g) => Boolean(state.checkIns[g.id]));
                        return (
                          <div key={guest.id} className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex min-w-0 items-center gap-3">
                              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${isArrived ? "bg-[#eaf2ec] text-[#315c45]" : "bg-[#f2f3ef] text-[#788075]"}`}>
                                {isArrived ? <Check size={17} /> : <UserRound size={17} />}
                              </div>
                              <div className="min-w-0">
                                <p className={`truncate text-sm font-semibold ${isArrived ? "text-[#647067]" : "text-[#252a24]"}`}>{guest.name}</p>
                                <div className="mt-0.5 flex flex-wrap items-center gap-2">
                                  {guest.householdId && <span className="inline-flex items-center gap-1 text-[11px] text-[#8a7150]"><Heart size={11} /> Couple / foyer</span>}
                                  {guest.note && <span className="text-[11px] text-[#9a8060]">{guest.note}</span>}
                                  {isArrived && state.checkIns[guest.id] && (
                                    <span className="text-[11px] text-[#64806a]">Arrivé à {new Date(state.checkIns[guest.id].checkedInAt).toLocaleTimeString("fr-CA", { hour: "2-digit", minute: "2-digit" })}</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                              {guest.householdId && (
                                <button
                                  onClick={() => toggleHousehold(guest)}
                                  className="rounded-lg border border-[#e5e1d7] px-3 py-2 text-xs font-semibold text-[#806b4d] hover:bg-[#faf7f0]"
                                >
                                  {householdArrived ? "Annuler le couple" : "Pointer le couple"}
                                </button>
                              )}
                              <button
                                onClick={() => toggleGuest(guest.id)}
                                className={`min-w-[116px] rounded-lg px-3 py-2 text-xs font-bold transition ${isArrived ? "border border-[#dfe2d9] bg-white text-[#697166] hover:bg-[#f7f8f4]" : "bg-[#315c45] text-white hover:bg-[#254936]"}`}
                              >
                                {isArrived ? "Annuler arrivée" : "Confirmer arrivée"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {visibleGuests.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#d9ddd3] bg-white px-5 py-12 text-center">
                  <Search className="mx-auto mb-3 text-[#a0a69c]" size={26} />
                  <p className="font-semibold">Aucun invité trouvé</p>
                  <p className="mt-1 text-sm text-[#858b81]">Essaie un autre nom ou change le filtre.</p>
                </div>
              )}
            </div>
          </section>

          <aside className="space-y-5">
            <section className="rounded-2xl border border-[#e5e7df] bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-bold">Vue des groupes</h3>
                  <p className="mt-1 text-xs text-[#858b81]">Sélectionne un groupe pour filtrer</p>
                </div>
                <PartyPopper size={19} className="text-[#66816a]" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {groupStats.map((group) => {
                  const complete = group.arrived === group.total;
                  return (
                    <button
                      key={group.groupId}
                      onClick={() => setSelectedGroup(selectedGroup === group.groupId ? null : group.groupId)}
                      className={`rounded-xl border p-2 text-center transition ${selectedGroup === group.groupId ? "border-[#315c45] bg-[#eaf2ec] ring-2 ring-[#315c45]/10" : complete ? "border-[#dce9dd] bg-[#f2f7f1]" : "border-[#eceee8] bg-[#fbfcf9] hover:border-[#aab9a8]"}`}
                    >
                      <span className="block text-sm font-bold">{group.groupId}</span>
                      <span className="mt-0.5 block text-[10px] text-[#7b8378]">{group.arrived}/{group.total}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-4 text-[11px] text-[#858b81]">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#91b596]" /> Complet</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#d8ddd3]" /> En attente</span>
              </div>
            </section>

            <section className="rounded-2xl border border-[#e5e7df] bg-white p-5 shadow-sm">
              <div className="mb-3 flex items-center gap-2">
                <AlertTriangle size={18} className="text-[#a47c3e]" />
                <h3 className="font-bold">Réinitialisation</h3>
              </div>
              <p className="mb-4 text-sm leading-6 text-[#747b72]">Remet toutes les personnes en attente. La liste des invités et leurs groupes ne seront pas supprimés.</p>
              {!showReset ? (
                <button onClick={() => setShowReset(true)} className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#eadfd5] px-3 py-2.5 text-sm font-semibold text-[#956044] hover:bg-[#fff9f5]">
                  <RotateCcw size={16} /> Réinitialiser les arrivées
                </button>
              ) : (
                <div className="rounded-xl border border-[#eadfd5] bg-[#fffaf6] p-3">
                  <p className="text-sm font-semibold text-[#855b42]">Confirmer la remise à zéro ?</p>
                  <p className="mt-1 text-xs text-[#947b6b]">Cette action ne peut pas être annulée.</p>
                  <div className="mt-3 flex gap-2">
                    <button onClick={resetAll} className="flex-1 rounded-lg bg-[#9b6046] px-3 py-2 text-xs font-bold text-white">Oui, réinitialiser</button>
                    <button onClick={() => setShowReset(false)} className="flex-1 rounded-lg border border-[#eadfd5] px-3 py-2 text-xs font-semibold">Annuler</button>
                  </div>
                </div>
              )}
            </section>

            <section className="rounded-2xl bg-[#315c45] p-5 text-white">
              <div className="mb-2 flex items-center gap-2 text-white/75"><CheckCircle2 size={17} /><span className="text-xs font-semibold uppercase tracking-wider">Conseil accueil</span></div>
              <p className="text-sm leading-6 text-white/90">Recherche le nom, annonce le numéro du groupe, puis confirme l'arrivée lorsque les invités sont dirigés vers leur table.</p>
            </section>
          </aside>
        </div>

        <footer className="mt-10 border-t border-[#e5e7df] pt-5 text-center text-xs text-[#92988e]">
          Wedding Seat Manager · Les données sont enregistrées dans ce navigateur.
        </footer>
      </div>
    </main>
  );
}

function StatCard({ icon, label, value, detail, accent = false }: {
  icon: React.ReactNode; label: string; value: string | number; detail: string; accent?: boolean;
}) {
  return (
    <div className={`rounded-2xl border p-4 shadow-sm ${accent ? "border-[#d8e6d9] bg-[#f0f6ef]" : "border-[#e9e9e2] bg-white"}`}>
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-xl ${accent ? "bg-[#dcebdc] text-[#315c45]" : "bg-[#f1f3ee] text-[#6e796d]"}`}>{icon}</div>
      <p className="text-xs font-medium text-[#7d8579]">{label}</p>
      <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
      <p className="mt-1 text-[11px] text-[#92988e]">{detail}</p>
    </div>
  );
}

function FilterButton({ active, onClick, children }: {
  active: boolean; onClick: () => void; children: React.ReactNode;
}) {
  return (
    <button onClick={onClick} className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${active ? "bg-[#315c45] text-white" : "border border-[#e2e5dc] bg-white text-[#687166] hover:bg-[#f4f6f1]"}`}>
      {children}
    </button>
  );
}

import type { Guest } from "@/types/guest";

const guests: Guest[] = [];
let nextId = 1;

function add(groupId: number, name: string, householdId?: string, note?: string) {
  guests.push({
    id: `guest-${nextId++}`,
    name,
    groupId,
    ...(householdId ? { householdId } : {}),
    ...(note ? { note } : {}),
  });
}

function addPair(groupId: number, first: string, second: string, householdId: string) {
  add(groupId, first, householdId);
  add(groupId, second, householdId);
}

function addRepeated(groupId: number, label: string, count: number, note?: string) {
  for (let i = 1; i <= count; i++) {
    add(groupId, `${label} #${i}`, undefined, note ?? "Invitation à identifier");
  }
}

// Groupe 1 — liens de couple non explicitement confirmés : entrées individuelles.
addPair(1, "Maman", "Papa", "g1-parents");
addPair(1, "Papa Dimi", "Femme Papa Dimi", "g1-papa-dimi");
["Papa Narcisse", "Mama Merline", "Mama Micheline"].forEach((name) => add(1, name));

// Groupe 2
addPair(2, "Sistavi", "Mari Sistavi", "g2-sistavi");
add(2, "Grande Soeur Patricia");
addPair(2, "Paul Vincent", "Femme Paul Vincent", "g2-paul-vincent");

// Groupe 3
["Eva", "Brandon", "Aurelle", "Mike", "Johanna", "Stive"].forEach((n) => add(3, n));

// Groupe 4
[
  "Tonton Mefire", "Tonton Petit paa", "Ami Tonton Petit paa", "Tonton Martin",
  "Tonton Credo", "Mere de tonton rock",
].forEach((n) => add(4, n));
addPair(4, "Soeur de tonton rock", "Mari Soeur tonton rock", "g4-soeur-tonton-rock");

// Groupe 5
addRepeated(5, "Ami Papa Narcisse", 8);

// Groupe 6
addRepeated(6, "Ami Papa Dim", 8);

// Groupe 7
addPair(7, "Tonton rock", "Femme tonton rock", "g7-tonton-rock");
addPair(7, "Tonton Stephane", "Femme Tonton Stephane", "g7-tonton-stephane");
addPair(7, "Tonton Roger", "Femme Tonton Roger", "g7-tonton-roger");
add(7, "Grace");
add(7, "Diane");

// Groupes 8 et 9
addRepeated(8, "NKP", 9, "Nom individuel à confirmer");
addRepeated(9, "NKP", 9, "Nom individuel à confirmer");

// Groupe 10
addPair(10, "Tonton Eli", "Femme Tonton Eli", "g10-tonton-eli");
addPair(10, "Diop", "Femme de Diop", "g10-diop");
addPair(10, "Yve", "Femme de Yve", "g10-yve");
add(10, "Ami Mike");

// Groupe 11
["Fabrice", "Sandra", "Ami Sandra", "Maryline", "Ami Maryline",
 "Ami de Lauriane", "Lauriane", "Ami de Maman"].forEach((n) => add(11, n));

// Groupe 12
add(12, "Steve");
addRepeated(12, "Invité Steve", 3);
add(12, "Julio");
add(12, "Invité Julio");
add(12, "Papi");
add(12, "Invité Papi");
add(12, "Ami Francine");

// Groupe 13
["Naomi", "Poala", "Sise", "Invité Sise", "Prisca", "Invité Prisca",
 "Wilson", "Patricia"].forEach((n) => add(13, n));

// Groupe 14
addPair(14, "Rwan", "Femme de Rwan", "g14-rwan");
["Ekom", "Daniel", "Fils de Daniel", "Kenelle", "Serge"].forEach((n) => add(14, n));

// Groupe 15
add(15, "Sony");
add(15, "Invité Sony");
add(15, "Aurelien");
add(15, "Invité Aurelien");
["Loic", "Tata Caro", "Gisele", "Josephine", "Fils de Josephine"].forEach((n) => add(15, n));

// Groupe 16
["Mirwais", "Frere Mirwais", "Daoud", "Arsene", "Cedric", "Gerard", "Donald"]
  .forEach((n) => add(16, n));

export const INITIAL_GUESTS = guests;
export const GROUP_IDS = Array.from({ length: 16 }, (_, i) => i + 1);

<script lang="ts">
  import { stan } from './lib/stan.svelte';
  import Cennik from './widoki/Cennik.svelte';
  import Kupcy from './widoki/Kupcy.svelte';
  import Zamowienie from './widoki/Zamowienie.svelte';
  import Zarobki from './widoki/Zarobki.svelte';
  import Czynsze from './widoki/Czynsze.svelte';
  import EdycjaCen from './widoki/EdycjaCen.svelte';
  import Tabele from './widoki/Tabele.svelte';
  import Osady from './widoki/Osady.svelte';
  import WidokSynchronizacji from './widoki/Synchronizacja.svelte';
  import { sync } from './lib/chmura';

  void sync.start();

  const WIDOKI = [
    ['cennik', 'Cennik', Cennik], ['kupcy', 'Kupcy', Kupcy], ['zamowienie', 'Zamówienie', Zamowienie],
    ['zarobki', 'Zarobki', Zarobki], ['czynsze', 'Czynsze', Czynsze], ['osady', 'Osady', Osady], ['edycja', 'Edycja cen', EdycjaCen],
    ['tabele', 'Zasady i tabele', Tabele], ['synchronizacja', 'Synchronizacja', WidokSynchronizacji],
  ] as const;
  const biezacy = $derived(WIDOKI.find(w => w[0] === stan.trasa.widok) ?? WIDOKI[0]);
  const Widok = $derived(biezacy[2]);
</script>

<header class="naglowek">
  <div class="naglowek-gora">
    <h1>Skarbiec Imperium</h1>
    {#if stan.wlasne}<a class="znacznik zloty" href="#edycja" title="Cennik zmieniony w Edycji cen">własne ceny</a>{/if}
  </div>
  <nav class="zakladki" aria-label="Zakładki">
    {#each WIDOKI as [id, nazwa]}
      <a href="#{id}" aria-current={id === biezacy[0] ? 'page' : undefined}>{nazwa}</a>
    {/each}
  </nav>
</header>
<main>
  {#if stan.wynik.blad}<div class="komunikat zly">Błąd w ustawieniach MG: {stan.wynik.blad}. Pokazuję cennik domyślny.</div>{/if}
  <Widok />
</main>
{#if $sync.konflikt || $sync.blad}
  <div class="komunikat nie-drukuj" role="status">Synchronizacja: {$sync.tekst} <a href="#synchronizacja">Otwórz</a></div>
{/if}
{#if stan.przypomnijEksport && !($sync.odblokowane && $sync.polaczone)}
  <div class="dymek-eksport nie-drukuj" role="status">
    Baza kupców jest tylko w tej przeglądarce. Zapisz kopię na dysku.
    <div class="przyciski" style="margin-top:6px">
      <button class="maly glowny" onclick={() => { stan.idz('#kupcy'); stan.odlozPrzypomnienie(); }}>Do eksportu</button>
      <button class="maly" onclick={() => stan.odlozPrzypomnienie()}>Później</button>
    </div>
  </div>
{/if}

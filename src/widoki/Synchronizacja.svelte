<script lang="ts">
  import { sync } from '../lib/chmura';
  import PanelSynchronizacji from '../komponenty/PanelSynchronizacji.svelte';
</script>

<h2>Synchronizacja między urządzeniami</h2>
<p class="drugi">Przenoszą się: moi kupcy, Edycja cen oraz osady i sytuacje MG.</p>
<div class="panel"><PanelSynchronizacji {sync} /></div>

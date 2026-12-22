<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { base } from '$app/paths';


	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>emreaslan</title>
</svelte:head>

<div class="app">
	<header>
		<a class="logo" href="{base}/">
			<span class="logo-mark">♞</span> emreaslan
		</a>
		<a class="license" href="https://github.com/emreaslan0609-prog/satranc/blob/main/README.md#license--credits" target="_blank" rel="noopener noreferrer" aria-label="Açık kaynak lisansı ve atıflar">GPL-3.0</a>
	</header>
	<main>
		{@render children()}
	</main>
</div>

<style>
	.app {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	header {
		display: flex;
		align-items: center;
		gap: 2rem;
		padding: 0.75rem 1.5rem;
		background: var(--panel);
		border-bottom: 1px solid var(--border);
	}

	.logo {
		font-weight: 700;
		font-size: 1.1rem;
		color: var(--text);
		text-decoration: none;
	}

	.logo-mark {
		color: var(--accent);
	}

	.license {
		margin-left: auto;
		font-size: 0.72rem;
		color: var(--text-dim);
		text-decoration: none;
	}

	.license:hover {
		text-decoration: underline;
	}

	main {
		flex: 1;
		padding: 1.5rem;
	}

</style>

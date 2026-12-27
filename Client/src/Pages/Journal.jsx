import { useEffect, useState } from "react";

const STORAGE_KEY = "trade-nest-journal-entries";

function getToday() {
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  return today.toISOString().slice(0, 10);
}

function readEntries() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function Journal() {
  const [entries, setEntries] = useState(readEntries);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }, [entries]);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      date: formData.get("date"),
      instrument: formData.get("instrument").trim(),
      setup: formData.get("setup").trim(),
      outcome: formData.get("outcome"),
      notes: formData.get("notes").trim(),
    };

    setEntries((current) => [newEntry, ...current]);
    setSavedMessage("Journal entry saved on this device.");
    form.reset();
    form.elements.date.value = getToday();
  }

  function deleteEntry(id) {
    setEntries((current) => current.filter((entry) => entry.id !== id));
  }

  return (
    <main className="min-h-screen bg-[#060B14] px-6 py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl animate-enter">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Trading Journal
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            Plan. Record. Review.
          </h1>
          <p className="mt-5 leading-7 text-gray-400">
            Keep a personal record of your trade ideas, outcomes and lessons.
            Use the notes to review your process over time.
          </p>
          <p className="mt-3 text-sm text-gray-500">
            Entries are saved in this browser on this device. They are not synced
            to an account or sent to a server.
          </p>
        </header>

        <section className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form
            onSubmit={handleSubmit}
            className="h-fit space-y-5 rounded-2xl border border-white/10 bg-[#0B1221] p-6 sm:p-8 animate-enter animate-enter-2"
          >
            <div>
              <h2 className="text-xl font-bold">Add a journal entry</h2>
              <p className="mt-2 text-sm text-gray-400">
                Record your own observations. This journal does not provide trade signals.
              </p>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm">Date</span>
              <input
                required
                name="date"
                type="date"
                defaultValue={getToday()}
                className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 text-white outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm">Instrument</span>
              <input
                required
                name="instrument"
                maxLength="60"
                placeholder="e.g. NIFTY 50"
                className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm">Setup or strategy</span>
              <input
                required
                name="setup"
                maxLength="100"
                placeholder="What were you observing?"
                className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none focus:border-[#D4AF37]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm">Outcome</span>
              <select
                name="outcome"
                defaultValue="Review pending"
                className="w-full rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 text-white outline-none focus:border-[#D4AF37]"
              >
                <option>Review pending</option>
                <option>Win</option>
                <option>Loss</option>
                <option>Break-even</option>
                <option>Practice only</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm">Notes</span>
              <textarea
                name="notes"
                rows="4"
                maxLength="1000"
                placeholder="Plan, observations and what you learned"
                className="w-full resize-y rounded-lg border border-white/15 bg-[#060B14] px-4 py-3 outline-none focus:border-[#D4AF37]"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-[#D4AF37] px-5 py-3 font-bold text-[#060B14] transition hover:-translate-y-0.5 hover:bg-[#F1D36B] active:scale-[0.98]"
            >
              Save journal entry
            </button>
            <p className="min-h-5 text-sm text-emerald-400" role="status" aria-live="polite">
              {savedMessage}
            </p>
          </form>

          <section aria-labelledby="journal-entries-heading" className="animate-enter animate-enter-3">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
                  Your notes
                </p>
                <h2 id="journal-entries-heading" className="mt-2 text-2xl font-bold">
                  Journal entries
                </h2>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-sm text-gray-400">
                {entries.length} {entries.length === 1 ? "entry" : "entries"}
              </span>
            </div>

            {entries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#0B1221] p-8 text-center">
                <p className="font-semibold">No entries yet</p>
                <p className="mt-2 text-sm text-gray-400">
                  Add a note using the form to start your journal.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {entries.map((entry) => (
                  <article
                    key={entry.id}
                    className="motion-card animate-enter rounded-2xl border border-white/10 bg-[#0B1221] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-xs text-gray-500">
                          {new Date(`${entry.date}T12:00:00`).toLocaleDateString()}
                        </p>
                        <h3 className="mt-1 text-lg font-bold">{entry.instrument}</h3>
                        <p className="mt-1 text-sm text-[#D4AF37]">{entry.setup}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-300">
                          {entry.outcome}
                        </span>
                        <button
                          type="button"
                          onClick={() => deleteEntry(entry.id)}
                          aria-label={`Delete ${entry.instrument} journal entry`}
                          className="rounded-md px-2 py-1 text-sm text-gray-400 transition hover:bg-red-400/10 hover:text-red-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    {entry.notes && (
                      <p className="mt-4 whitespace-pre-wrap border-t border-white/10 pt-4 text-sm leading-6 text-gray-400">
                        {entry.notes}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}

export default Journal;

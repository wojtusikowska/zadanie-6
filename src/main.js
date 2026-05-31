import './style.css'
import dayjs from 'dayjs'

const supabase_url = "https://qqrohnedlsejdvtngquu.supabase.co/rest/v1/";
const api_key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFxcm9obmVkbHNlamR2dG5ncXV1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2NjkzOTEsImV4cCI6MjA5NTI0NTM5MX0.Jc7k5sVnJ-vBaC1b0giYXsADbmwFzwB1XadwAI8iFAU";

async function pobierzartykuly() {
  try {
    const sortowanie = document.getElementById('selekcja').value;
    const pelnyadres = `${supabase_url}article?select=*&order=${sortowanie}`;

    const response = await fetch(pelnyadres, {
      method: 'GET',
      headers: {
        'apiKey': api_key
      }
    });

    const data = await response.json();
    const pojemnik = document.getElementById('app');
    pojemnik.innerHTML = '';
    data.forEach(artykul => {
      const formatowaniedaty = dayjs(artykul.created_at).format('DD-MM-YYYY');
      const HTMLartykul =
      `<article class="bg-white p-6 rounded-xl border border-cyan-100 shadow-sm flex flex-col gap-2 mb-4">
          <header class="border-b border-cyan-50 pb-3 mb-2">
            <h2 class="text-2xl font-bold text-cyan-800">${artykul.title}</h2>
            <h3 class="text-lg text-cyan-600 font-medium">${artykul.subtitle}</h3>
          </header>
          <div class="text-sm text-slate-400 flex gap-4">
            <span>Autor: <span class="font-semibold text-slate-600">${artykul.author}</span></span>
            <span>Data: ${formatowaniedaty}</span>
          </div>
          <p class="text-slate-700 mt-2 leading-relaxed">${artykul.content}</p>
        </article>`;
        pojemnik.innerHTML += HTMLartykul;
    });
    console.log("Pobrane artykuły z Supabase:", data);
  } catch (error) {
    console.error('Wystąpił błąd podczas pobierania:', error);
  }
}

pobierzartykuly();

document.getElementById('selekcja').addEventListener('change', () => {
  pobierzartykuly();
});

const formularz = document.getElementById('formularz');
formularz.addEventListener('submit', async (zdarzenie) => {
  zdarzenie.preventDefault();
  const tytul = document.getElementById('title').value;
  const podtytul = document.getElementById('subtitle').value;
  const autor = document.getElementById('author').value;
  const tresc = document.getElementById('content').value;
  const data = document.getElementById('created_at').value;

  const nowyartykul = {
    title: tytul,
    subtitle: podtytul,
    author: autor,
    content: tresc,
    created_at: data
  };

  try {
    const response = await fetch(`${supabase_url}article`, {
      method: 'POST',
      headers: {
        'apiKey': api_key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(nowyartykul)
    });

    if (response.status === 201) {
      console.log("Artykuł poleciał do bazy.");
      formularz.reset(); 
      pobierzartykuly(); 
    } else {
      console.error("Coś poszło nie tak. Status:", response.status);
    }

  } catch (error) {
    console.error('Wystąpił błąd podczas wysyłania:', error);
  }
})
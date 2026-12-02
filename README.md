# VuoroDemo

**Live demo:** https://vuorodemo-hez2rkktc-hannaypp-4758.vercel.app/

## 1. Projektin tarkoitus

Vuorodemo on selainpohjainen minidemo siivousalan työvuorojen päivittäiseen hallintaan.
Projektin tavoitteena on havainnollistaa, miten työvuorojen hallintaa, työntekijöiden poissaoloja ja työvuorojen uudelleenjärjestelyä voitaisiin toteuttaa yhdessä käyttöliittymässä.

Demo on toteutettu kuvitteellisella esimerkkidatalla, eikä se ole yhteydessä oikeisiin työntekijätietoihin tai ulkoisiin järjestelmiin.

## 2. Toteutetut ominaisuudet

Demossa on toteutettu seuraavat toiminnallisuudet:

- **Kirjautuminen:** Käyttäjä pääsee hallintanäkymään kirjautumisen kautta.
- **Työvuorojen hallinta:** Työvuorojen tarkastelu, lisääminen ja tilan muuttaminen.
- **Poissaolojen hallinta:** Työntekijän merkitseminen poissaolevaksi.
- **Työvuorojen siirtäminen:** Poissaolevan työntekijän työvuoron siirtäminen toiselle työntekijälle.
- **Päällekkäisyyksien tarkistus:** Järjestelmä estää työvuoron lisäämisen tai siirtämisen, jos työntekijällä on jo päällekkäinen työvuoro.
- **Työntekijöiden tilannekuva:** Yhteenveto työntekijöiden työtilanteesta.
- **Tapahtumaloki:** Käyttäjän tekemät muutokset tallentuvat tapahtumalokiin.

## 3. Teknologiat ja toteutusratkaisut

Projektissa käytetyt teknologiat:

- React
- TypeScript
- Vite
- CSS

Sovellus on toteutettu komponenttipohjaisesti, jotta eri toiminnallisuudet ovat selkeästi eroteltuja ja sovellusta on helpompi jatkokehittää.
Työvuorojen käsittelyyn liittyvä logiikka on toteutettu siten, että esimerkiksi työvuorojen päällekkäisyydet tarkistetaan ennen muutosten hyväksymistä.

## 4. Kirjautuminen ja tietoturva

Koska kyseessä on tekninen demo, kirjautumistunnukset on kovakoodattu sovellukseen:

- **Käyttäjätunnus:** Admin
- **Salasana:** admin123

Kirjautuminen on toteutettu ainoastaan demon käyttöliittymän havainnollistamista varten. Kyseessä ei ole oikea tunnistautumisratkaisu, eikä sitä tule käyttää tuotantoympäristössä. Tuotantokäytössä tunnistautuminen tulisi toteuttaa erillisellä palvelinpuolen ratkaisulla, jossa käyttäjätunnusten ja salasanojen käsittely on turvallista.

## 5. Testaus

Sovelluksen toiminnallisuuksia on testattu manuaalisesti selaimessa.

Testauksessa on tarkistettu muun muassa:

- Kirjautuminen oikeilla ja virheellisillä tunnuksilla.
- Työvuoron lisääminen.
- Työvuoron tilan muuttaminen.
- Työntekijän merkitseminen poissaolevaksi.
- Työvuoron siirtäminen toiselle työntekijälle.
- Päällekkäisten työvuorojen estäminen.
- Tapahtumalokin päivittyminen tehtyjen muutosten perusteella.
- Uloskirjautuminen.

Lisäksi projektin tuotantoversion rakentaminen on tarkistettu komennolla `npm run build`.

## 6. Rajaukset ja jatkokehitys

Demo on toteutettu rajattuna kokonaisuutena, joten kaikkia oikean työvuorosuunnittelujärjestelmän ominaisuuksia ei ole sisällytetty siihen. 

### Huomio demon käytöstä

Demo käyttää esimerkkidataa, ja käyttäjän tekemät muutokset tallentuvat ainoastaan sovelluksen muistissa. Tietoja ei tallenneta tietokantaan tai selaimen pysyvään tallennustilaan. Sivun päivittäminen (refresh) tai selaimen uudelleenlataaminen palauttaa sovelluksen alkuperäiseen esimerkkitilaan. Myös tehdyt muutokset ja tapahtumaloki nollautuvat.

Mahdollisia jatkokehityskohteita olisivat esimerkiksi:

- Tietokannan ja palvelinpuolen toteutus.
- Oikea käyttäjähallinta ja tunnistautuminen.
- Työvuorojen pysyvä tallentaminen.
- Työntekijöiden omat näkymät ja käyttöoikeudet.
- Työvuorojen suunnittelu useammalle päivälle.
- Poissaolojen ja työvuoromuutosten ilmoitukset.

## 7. Sovelluksen käynnistäminen paikallisesti

Vaatimuksena on Node.js ja npm.

1. Lataa tai kloonaa projektin lähdekoodi.
2. Avaa projektin kansio terminaalissa.
3. Asenna riippuvuudet:

```bash
npm install
```

4. Käynnistä kehityspalvelin:

```bash
npm run dev
```

5. Avaa terminaalissa ilmoitettu paikallinen osoite selaimessa (yleensä http://localhost:5173).

Tuotantoversion voi rakentaa komennolla:

```bash
npm run build
```

---

**Demo:** https://vuorodemo-hez2rkktc-hannaypp-4758.vercel.app/

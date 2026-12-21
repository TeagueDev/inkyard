const $ = (id) => document.getElementById(id);
const classes = [
  [
    'Screen print',
    'Screen printing',
    85,
    3,
    'Pull two layers of ink through a screen to make a coastal sunset. Take home three prints, including one on heavyweight cotton paper.',
    '#123f40',
    '#fa572b',
  ],
  [
    'Linocut',
    'Linocut carving',
    65,
    2,
    'Carve a shoreline into soft lino and hand-print your own edition. Keep your block for the next print.',
    '#352956',
    '#ef8092',
  ],
  [
    'Risograph',
    'Risograph printing',
    55,
    2,
    'Layer paper cutouts and explore color overlaps on the studio duplicator. Leave with ten two-color posters.',
    '#203984',
    '#efac20',
  ],
];
const reservationSlot = 'inkyard-reservation-1';
let booking = JSON.parse(localStorage.getItem(reservationSlot) || 'null');
let course = booking?.course ?? 0,
  day = 0,
  slot = 0,
  count = 1;
const dates = Array.from({ length: 5 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() + i + 1);
  return date;
});
const hours = ['10:00 AM', '1:30 PM', '5:00 PM'];
const seats = () => [4, 2, 0, 3, 1, 5, 2][(day * 3 + slot + course) % 7];
const usd = (cents) => '$' + (cents / 100).toFixed(2);
const total = () => usd(classes[course][2] * 100 * count);
const caption = () =>
  classes[course][1] +
  ' · ' +
  dates[day].toLocaleDateString('en-US', { dateStyle: 'full' }) +
  ' · ' +
  hours[slot] +
  ' · ' +
  count +
  ' seat' +
  (count === 1 ? '' : 's') +
  ' · ' +
  total();
function choices(id, items, active, fn, attr) {
  $(id).replaceChildren(
    ...items.map((text, i) => {
      const b = document.createElement('button');
      b.innerHTML = text;
      b.dataset[attr] = i;
      b.disabled = id === 'times' && text.includes('Full');
      b.className = i === active ? 'on' : '';
      b.setAttribute('aria-pressed', i === active);
      b.onclick = () => {
        fn(i);
        render();
      };
      return b;
    }),
  );
}
function resetSlot() {
  slot = 0;
  if (!seats()) slot++;
  count = Math.min(count, seats());
}
function render() {
  const [, title, fee, duration, desc, color, sun] = classes[course];
  $('classes').hidden = !!booking;
  $('classes').style.display = booking ? 'none' : 'flex';
  $('name').textContent = title;
  $('desc').textContent = desc;
  $('meta').textContent = duration + ' hours   /   Beginner   /   $' + fee + ' per seat';
  $('edition').textContent = 'VOL. 0' + (course + 1);
  document.querySelector('figure svg').style.color = color;
  $('sun').setAttribute('fill', sun);
  $('ticket').hidden = !booking;
  $('picker').hidden = !!booking;
  if (booking) {
    $('guest').textContent = 'You’re on the list, ' + booking.guest + '.';
    $('summary').textContent = booking.caption;
    return;
  }
  choices(
    'classes',
    classes.map((c) => c[0]),
    course,
    (i) => {
      course = i;
      resetSlot();
    },
    'class',
  );
  $('month').textContent = dates[day].toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  choices(
    'days',
    dates.map(
      (d) =>
        d.toLocaleDateString('en-US', { weekday: 'short' }) +
        '<strong>' +
        d.getDate() +
        '</strong>',
    ),
    day,
    (i) => {
      day = i;
      resetSlot();
    },
    'date',
  );
  choices(
    'times',
    hours.map((t, i) => {
      const n = [4, 2, 0, 3, 1, 5, 2][(day * 3 + i + course) % 7];
      return t + '<br>' + (n ? n + ' left' : 'Full');
    }),
    slot,
    (i) => {
      slot = i;
      count = Math.min(count, seats());
    },
    'time',
  );
  $('qty').replaceChildren(...Array.from({ length: seats() }, (_, i) => new Option(i + 1, i + 1)));
  $('qty').value = count;
  $('price').textContent = total();
}
$('qty').onchange = (e) => {
  count = Number(e.target.value);
  render();
};
const dialog = document.querySelector('dialog');
const input = document.querySelector('input');
$('reserve').onclick = $('cancel').onclick = () => {
  $('prompt').textContent = booking ? 'Release your seats?' : 'Check your selection';
  $('details').textContent = booking ? booking.caption : caption();
  input.parentElement.hidden = input.disabled = !!booking;
  input.value = '';
  $('confirm').textContent = booking ? 'Cancel reservation' : 'Confirm demo reservation';
  dialog.showModal();
};
document.querySelector('form').onsubmit = (e) => {
  e.preventDefault();
  if (booking) {
    localStorage.removeItem(reservationSlot);
    booking = null;
    resetSlot();
  } else {
    booking = { guest: input.value.trim(), course, caption: caption() };
    localStorage.setItem(reservationSlot, JSON.stringify(booking));
  }
  dialog.close();
  render();
};
render();

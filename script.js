function clock() {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  let months = [
    "January",
    "Februrary",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let hrs = document.querySelector("#hours");
  let min = document.querySelector("#minutes");
  let sec = document.querySelector("#seconds");
  let period = document.querySelector("#ampm");
  let date = document.querySelector("#ddmmyy");
  let daay = document.querySelector("#dd");
  let time = new Date();

  let h = time.getHours();
  let m = time.getMinutes();
  let s = time.getSeconds();
  let da = time.getDay();
  let dd = time.getDate();
  let mm = time.getMonth();
  let yy = time.getFullYear();
  if (h > 12) {
    h = h - 12;
  }
  if (h == 0) {
    h = 12;
  }
  let ampm = h <= 12 ? "AM" : "PM";
  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  hrs.innerHTML = h;
  min.innerHTML = m;
  sec.innerHTML = s;
  period.innerHTML = ampm;
  daay.innerHTML = days[da];
  date.innerHTML = months[mm] + " " + dd + "," + yy;
}
setInterval(clock, 1000);

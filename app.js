(function () {
  // 1) Create a form at formspree.io, 2) paste its endpoint below (looks like https://formspree.io/f/abcdwxyz).
  var FORM_URL = window.BH_FORM_URL || "https://formspree.io/f/YOUR_FORM_ID";
  var form = document.getElementById("signup");
  if (!form) return;
  var msg = document.getElementById("f-msg"),
    btn = document.getElementById("f-btn");
  function show(cls, text, pre) {
    msg.hidden = false;
    msg.className = "msgbox " + cls;
    msg.textContent = "";
    var p = document.createElement("p");
    p.textContent = text;
    msg.appendChild(p);
    if (pre) {
      var q = document.createElement("pre");
      q.textContent = pre;
      msg.appendChild(q);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "btn ghost";
      b.style.marginTop = "10px";
      b.textContent = "Copy details";
      b.addEventListener("click", function () {
        try {
          navigator.clipboard.writeText(pre).then(
            function () {
              b.textContent = "Copied";
            },
            function () {
              sel(q);
            },
          );
        } catch (e) {
          sel(q);
        }
      });
      msg.appendChild(b);
    }
  }
  function sel(el) {
    var r = document.createRange();
    r.selectNodeContents(el);
    var s = getSelection();
    s.removeAllRanges();
    s.addRange(r);
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var d = {
      name: form.name.value.trim(),
      business: form.business.value.trim(),
      type: form.type.value,
      contact: form.contact.value.trim(),
      note: form.note.value.trim(),
    };
    if (!d.name || !d.business || !d.contact) {
      show("", "Please fill in your name, business name and a phone or email.");
      return;
    }
    if (form._gotcha && form._gotcha.value) {
      return;
    } // spam trap
    var text =
      "Name: " +
      d.name +
      "\nBusiness: " +
      d.business +
      "\nType: " +
      d.type +
      "\nContact: " +
      d.contact +
      (d.note ? "\nNote: " + d.note : "");
    var fail =
      "Your details could not be sent. Copy them below and send them to your BusyHands contact.";
    if (FORM_URL.indexOf("YOUR_FORM_ID") > -1) {
      show("", fail, text);
      return;
    }
    btn.disabled = true;
    fetch(FORM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: d.name,
        business: d.business,
        type: d.type,
        contact: d.contact,
        note: d.note,
        _subject: "BusyHands pilot sign-up: " + d.business,
      }),
    })
      .then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        form.reset();
        show(
          "ok",
          "Thanks. Your details were sent and our team will contact you about the pilot.",
        );
      })
      .catch(function () {
        show("", fail, text);
      })
      .then(function () {
        btn.disabled = false;
      });
  });
})();

(function () {
  'use strict';

  var evidence = Array.isArray(window.EVIDENCE_DATA) ? window.EVIDENCE_DATA : [];
  var track = document.getElementById('evidence-track');
  var railDots = document.getElementById('evidence-rail-dots');
  var detail = document.getElementById('evidence-detail');
  var detailTitle = document.getElementById('detail-title');
  var detailNote = document.getElementById('detail-note');
  var detailDesc = document.getElementById('detail-desc');
  var detailSource = document.getElementById('detail-source');
  var detailImage = document.getElementById('detail-image');
  var detailImageFallback = document.getElementById('detail-image-fallback');
  var startButton = document.getElementById('start-button');

  if (!track || !detail) {
    return;
  }

  if (!evidence.length) {
    track.textContent = '物证数据未加载，请检查 data.js 是否与 index.html 位于同一目录。';
    var emptyRail = document.querySelector('.evidence-rail');
    if (emptyRail) {
      emptyRail.hidden = true;
    }
    return;
  }

  var nodes = [];
  var railDotElements = [];
  var openIndex = -1;

  function makeSpan(className, text) {
    var span = document.createElement('span');
    span.className = className;
    span.textContent = text;
    return span;
  }

  function createRailDots() {
    if (!railDots) {
      return;
    }

    evidence.forEach(function (item, index) {
      var dot = document.createElement('span');
      dot.className = 'rail-dot';
      dot.dataset.index = String(index);
      railDots.appendChild(dot);
      railDotElements.push(dot);
    });
  }

  function createHeroIndex() {
    var heroIndex = document.getElementById('hero-index');
    var heroIndexList = document.getElementById('hero-index-list');

    if (!heroIndex || !heroIndexList) {
      return;
    }

    evidence.forEach(function (item, index) {
      var listItem = document.createElement('li');
      var number = makeSpan('hero__index-number', String(index + 1).padStart(2, '0'));
      var name = makeSpan('hero__index-name', item.title);
      listItem.append(number, name);
      heroIndexList.appendChild(listItem);
    });

    heroIndex.hidden = false;
  }

  function createEvidenceNode(item, index) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'evidence-node';
    button.id = 'evidence-node-' + (index + 1);
    button.dataset.index = String(index);
    button.setAttribute('aria-label', item.label + ' · ' + item.title);
    button.setAttribute('aria-controls', 'evidence-detail');
    button.setAttribute('aria-expanded', 'false');

    var meta = document.createElement('span');
    meta.className = 'node-meta';
    meta.append(
      makeSpan('node-number', String(index + 1).padStart(2, '0')),
      makeSpan('node-label', item.label)
    );

    var title = makeSpan('node-title', item.title);

    var thumb = document.createElement('span');
    thumb.className = 'node-thumb';
    var image = document.createElement('img');
    image.src = item.image;
    image.alt = item.imageAlt || '';
    image.width = 1600;
    image.height = 1100;
    image.decoding = 'async';
    var fallback = makeSpan('node-thumb__fallback', '图片待替换');
    fallback.hidden = true;
    image.addEventListener('error', function () {
      image.hidden = true;
      fallback.hidden = false;
    });
    thumb.append(image, fallback);

    var action = document.createElement('span');
    action.className = 'node-action';
    action.setAttribute('aria-hidden', 'true');
    var actionText = makeSpan('node-action__text', '查看物证');
    var actionArrow = makeSpan('node-action__arrow', '↗');
    action.append(actionText, actionArrow);

    button.append(meta, title, thumb, action);

    button.addEventListener('click', function () {
      if (openIndex === index) {
        closeEvidence();
      } else {
        openEvidence(index);
      }
    });

    track.appendChild(button);
    nodes.push({
      button: button,
      actionText: actionText,
      actionArrow: actionArrow
    });
  }

  function syncUI() {
    nodes.forEach(function (node, index) {
      var isActive = index === openIndex;
      var isDimmed = openIndex !== -1 && !isActive;

      node.button.classList.toggle('is-active', isActive);
      node.button.classList.toggle('is-dimmed', isDimmed);
      node.button.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      node.actionText.textContent = isActive ? '收起' : '查看物证';
      node.actionArrow.textContent = isActive ? '↑' : '↗';
    });

    railDotElements.forEach(function (dot, index) {
      dot.classList.toggle('is-active', index === openIndex);
      dot.classList.toggle('is-dimmed', openIndex !== -1 && index !== openIndex);
    });

    detail.hidden = openIndex === -1;
  }

  function fillDetail(item) {
    detailTitle.textContent = item.label + ' · ' + item.title;
    detailNote.textContent = item.note;
    detailDesc.textContent = item.desc;
    detailSource.textContent = item.source;

    detail.classList.remove('is-portrait');
    detailImage.hidden = false;
    detailImageFallback.hidden = true;
    detailImage.alt = item.imageAlt || '';
    detailImage.src = item.image;

    if (detailImage.complete) {
      updateDetailOrientation();
    }
  }

  function motionBehavior() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'auto';
    }
    return 'smooth';
  }

  function maybeRevealDetail() {
    var rect = detail.getBoundingClientRect();
    var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    var visibleHeight = viewportHeight - rect.top;
    var desiredVisibleHeight = Math.min(rect.height, 180);

    if (visibleHeight < desiredVisibleHeight) {
      detail.scrollIntoView({
        behavior: motionBehavior(),
        block: 'start'
      });
    }
  }

  function openEvidence(index) {
    var item = evidence[index];
    if (!item) {
      return;
    }

    openIndex = index;
    fillDetail(item);
    syncUI();
    maybeRevealDetail();
  }

  function closeEvidence() {
    openIndex = -1;
    syncUI();
  }

  function updateDetailOrientation() {
    var isPortrait = detailImage.naturalWidth > 0 && detailImage.naturalHeight > detailImage.naturalWidth;
    detail.classList.toggle('is-portrait', isPortrait);
  }

  detailImage.addEventListener('error', function () {
    detailImage.hidden = true;
    detailImageFallback.hidden = false;
    detail.classList.remove('is-portrait');
  });

  detailImage.addEventListener('load', function () {
    detailImage.hidden = false;
    detailImageFallback.hidden = true;
    updateDetailOrientation();
  });

  track.addEventListener('keydown', function (event) {
    var button = event.target.closest ? event.target.closest('.evidence-node') : null;
    if (!button) {
      return;
    }

    var currentIndex = Number(button.dataset.index);
    var targetIndex = null;

    if (event.key === 'ArrowRight') {
      targetIndex = (currentIndex + 1) % nodes.length;
    } else if (event.key === 'ArrowLeft') {
      targetIndex = (currentIndex - 1 + nodes.length) % nodes.length;
    } else if (event.key === 'Home') {
      targetIndex = 0;
    } else if (event.key === 'End') {
      targetIndex = nodes.length - 1;
    } else if (event.key === 'Escape') {
      if (openIndex !== -1) {
        event.preventDefault();
        closeEvidence();
      }
      return;
    } else {
      return;
    }

    event.preventDefault();
    openEvidence(targetIndex);
    nodes[targetIndex].button.focus({ preventScroll: true });
  });

  if (startButton) {
    startButton.addEventListener('click', function () {
      var firstNode = nodes[0] && nodes[0].button;
      if (!firstNode) {
        return;
      }

      firstNode.scrollIntoView({
        behavior: motionBehavior(),
        block: 'center'
      });
      firstNode.focus({ preventScroll: true });
    });
  }

  createRailDots();
  createHeroIndex();
  evidence.forEach(createEvidenceNode);
  syncUI();

  window.EVIDENCE_UI = {
    openIndex: function () {
      return openIndex;
    },
    open: openEvidence,
    close: closeEvidence
  };
})();

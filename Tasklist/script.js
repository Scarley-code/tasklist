$(document).ready(function () {
  let contadorTareas = 0;

  // --- NUEVA TAREA ---
  $("#new").click(function () {
    contadorTareas++;
    const nuevaTarea = `
            <li class="task-item ntask" data-status="pending">
                <input type="checkbox" class="task-check">
                <span class="task-text">Tarea ${contadorTareas}</span>
            </li>`;
    $("ul").append(nuevaTarea);
  });

  // --- MARCAR COMO COMPLETADAS ---
  $("#set-completed").click(function () {
    $(".task-check:checked")
      .closest("li")
      .each(function () {
        $(this)
          .attr("data-status", "completed")
          .removeClass("ntask rtask")
          .addClass("task")
          .fadeOut(300);
      });
  });

  // --- MARCAR COMO PENDIENTES (RESTAURAR) ---
  $("#set-pending").click(function () {
    $(".task-check:checked")
      .closest("li")
      .each(function () {
        $(this)
          .attr("data-status", "pending")
          .removeClass("task rtask")
          .addClass("ntask")
          .fadeOut(300);
      });
  });

  // --- BORRAR ---
  $("#del").click(function () {
    $(".task-check:checked")
      .closest("li")
      .each(function () {
        const item = $(this);
        if (item.attr("data-status") === "deleted") {
          item.remove(); // Borrado definitivo si está marcada como eliminada.
        } else {
          item
            .attr("data-status", "deleted")
            .removeClass("ntask task")
            .addClass("rtask")
            .fadeOut(300);
        }
      });
  });

  // --- NAVEGACIÓN (FILTROS) ---
  $("#notCompleted, #completed, #deleted").click(function () {
    const id = $(this).attr("id");
    let filtro = "pending";
    if (id === "completed") filtro = "completed";
    if (id === "deleted") filtro = "deleted";

    $(".task-item").hide();
    $(`.task-item[data-status="${filtro}"]`).show();
    $(".completedTasks h2").text($(this).text());
    $(".task-check").prop("checked", false); // Limpiar checks
  });
});

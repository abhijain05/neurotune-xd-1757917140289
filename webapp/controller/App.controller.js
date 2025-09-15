sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
  "use strict";

  /**
   * @name converted.productsetupwizardview.controller.App
   * @class The App controller is the main controller for the application.
   * It handles the app's initialization and routing.
   * @extends sap.ui.core.mvc.Controller
   */
  return Controller.extend("converted.productsetupwizardview.controller.App", {
    /**
     * Initializes the app controller.
     * This is called when the view is instantiated and is used to perform
     * any setup required before the view is rendered.
     */
    onInit: function () {
      console.log("App controller initialized");

      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      if (oRouter) {
        console.log("Router found, initializing navigation");

        // Add error handling for routing
        oRouter.attachBypassed(function (oEvent) {
          console.log("Route bypassed:", oEvent.getParameter("hash"));
        });

        // Navigate to main view if no hash is set
        if (!window.location.hash || window.location.hash === "#") {
          console.log("No hash found, navigating to main route");
          setTimeout(function () {
            oRouter.navTo("main"); // Corrected route name to "main"
          }, 100);
        }
      } else {
        console.error("Router not found in App controller");
      }
    }
  });
});

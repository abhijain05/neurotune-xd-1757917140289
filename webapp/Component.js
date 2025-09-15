sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/Device"
], function (UIComponent, Device) {
  "use strict";

  /**
   * @name converted.productsetupwizardview.Component
   * @class The component for the Product Setup Wizard application.
   * @extends sap.ui.core.UIComponent
   */
  return UIComponent.extend("converted.productsetupwizardview.Component", {
    metadata: {
      manifest: "json"
    },

    /**
     * The component is initialized by UI5 automatically during the startup of the app
     */
    init: function () {
      // Call the base component's init function
      UIComponent.prototype.init.apply(this, arguments);

      // Set device model
      this.setModel(new sap.ui.model.json.JSONModel(Device), "device");

      // Initialize the router for navigation
      this.getRouter().initialize();
    }
  });
});

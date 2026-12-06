# Dataform lifecycle boundary control

This disposable package is used only in an owned Google Cloud VRP test. Its
post-install hook asks one child Node process for a fixed marker and stores that
marker as the package export. It makes no network request and reads no data.

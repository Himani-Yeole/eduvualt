const admin = require("firebase-admin");

let firebaseApp;

const initFirebase = () => {
  if (!firebaseApp) {
    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: "eduvault-9c938",
        privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQCasSQLjzrZyJXz\nG29bNdpqiJEyX0Y0uQBXdptZ5+sC/P/ajBJrEj3ssXPMp/qsbs7d30tLMae6AzTi\nUA3KfGh9dNQsrDqFShmYjPyTJdWdOFvS+VAlBj4Og2+JpFWJ5grwrljkHN5j6788\nJG66U0zWaEeSOxaZrvUVzog3zC7trBfwGsX6l29EQqzsCuFi1Mb00CXSxkMJRJ8D\nikVybz2GCGt8TvoWQ+6guMZQPHupkQ+Z0ezMuD6AapSY0RQNfzShpOO89h2EaSvc\n7b4OmbvlEt+x1jOqAx4r/PbVVsmiAzuPX+YqqSc9InUdz1Ku3Leppf9Zg1Q40S9R\nr52ag57PAgMBAAECggEAJzAqA/2oeISOrDQujSpC50sqkVq+g9u8IOwspeWRTUP/\nowNqJRLNejloLxf88pLtuBp5zhZJud9XFeAW5k2HAQVIPPryplKj0lghIjvq9jXR\nWUyMh5yhuvaEGpf1jYYoDln0rfE8S47s9tT58hzpMcXgH8T1UECY2Qnly1DgMJhL\n73sl3Dv2oT2IoZIzhbcxYHMsfJc68HZAWkCcMXoSoygngOQXsLbiPoxbHeuqSoLI\nd6vn9BwYZLKDUZqIxQBKJYeTmfWuxU2oUceiIpAVZghVA74d4ix3B4a74FZUdA2Z\n2tpPLPFSbsTeS7rzu1XAjWSWv40eozyr9+VgqdG7GQKBgQDKBh/xkHw+Hac0zYa8\nohBHp37sxCY0BjLg4fxdeyKeoq3lSqnf2m+MSoSNLPiv0nKC9RRDC1wBVil+1A0x\nJWgeJU2UO/0bFley5ri3ra1rRlUs2gNDdaLb1TvW2fjXJr2iXjBO/8Mf1ONkkonf\nMmNnTJSutMEtutUWV/aXudP2qQKBgQDEBaQPSZTwDA9yrK9wkEcuw7TVPF0JtGt+\ndO1qHKAfWdrJpyeIm8aF01CvTrhPNeiiy0yHgD5bLKFZDpJ+DElGjPenjjarAJt3\nWfSqcgEfuy+pkyrPsjNLCxJ0s9dQ9TEjaXq+ebEI1QSCMtpTXvgb7YGgoxhba9rB\n+ncasNdstwKBgB1wUwtScKhkjc8F/BJU02Z9o+NAmgiOtq9KfwnoPZ08O3bkMGjs\nXcDlwvcHjJ2iXwlySSeT6i5PrfBLWjjFKKzr5qgpLbLayKDLOjOZ3WF6eEL26e7U\nn4zFP9kJHlfLz2pvqz53yqlCzngDWo/puc59vFTRBi1xwkdlPgvSCm8xAoGBAIDy\n1QHZfciLpn3ha2e5AZqZ05OSqgGAVlZRxPxQ6GS3T13oP/F1yBqw8BrixgwVgnvV\nEPryOhLwQRO8qlGQ84MdqKzouL21IJBa9MBLTsH4+VmsHjWTHHr5RaLPy4zOPwz0\njnJOy07sEpMzsLu3da+pheSOZa9+O+HvSfqc6pnxAoGBAI+6PBlmC83JOyul0yEj\nfmxIBiXhUEwiOLDYo/C3rIJm01/ar0Bh3/MdnbdhDF7ul2IEXHRCuLlLlR4RI8Id\nfJiQyN5TlGyTPbACnAdyN3Brg1UAnkWtPV6E4cSy5ouYqAukx9l2mbg5Fhd+wpUY\n99OMZAFSOzE+Xr0iBs/QUlfy\n-----END PRIVATE KEY-----\n".replace(/\\n/g, "\n"),
        clientEmail: "firebase-adminsdk-fbsvc@eduvault-9c938.iam.gserviceaccount.com",
      }),
    });
  }
  return firebaseApp;
};

module.exports = { admin, initFirebase };
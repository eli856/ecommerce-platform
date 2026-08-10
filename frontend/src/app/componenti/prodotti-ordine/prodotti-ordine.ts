import { Component, ChangeDetectorRef, OnInit, inject } from "@angular/core";
import { DecimalPipe } from "@angular/common";

import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatDialog } from "@angular/material/dialog";

import { AuthServices } from "../../auth/auth-services";
import { OrdineServices } from "../../services/ordine-services";
import { ProdottiOrdineServices } from "../../services/prodotti-ordine-services";

import { OrdineDTO } from "../../services/ordine-types";

import { ProdottiOrdineDialog } from "../../dialogs/prodotti-ordine-dialog/prodotti-ordine-dialog";

@Component({
  selector: "app-prodotti-ordine",
  standalone: true,
  imports: [
    MatCardModule,
    MatDividerModule,
    MatIconModule,
    MatButtonModule,
    DecimalPipe,
  ],
  templateUrl: "./prodotti-ordine.html",
  styleUrl: "./prodotti-ordine.css",
})
export class ProdottiOrdine implements OnInit {
  private readonly ordineS = inject(OrdineServices);

  private readonly prodottiOrdineS = inject(ProdottiOrdineServices);

  private readonly auth = inject(AuthServices);

  private readonly dialog = inject(MatDialog);

  private readonly cdr = inject(ChangeDetectorRef);

  ordini: OrdineDTO[] = [];

  isVenditore = false;

  vista: "acquisti" | "vendite" = "acquisti";

  userId = 0;

  ngOnInit(): void {
    const grant = this.auth.grant();

    if (!grant?.userId) {
      return;
    }

    this.userId = Number(grant.userId);

    this.isVenditore = grant.isVenditore === true;

    this.caricaAcquisti();
  }

  caricaAcquisti() {
    this.vista = "acquisti";

    this.ordineS.getAllByUserId(this.userId).subscribe({
      next: (res) => {
        this.ordini = res;

        this.cdr.detectChanges();
      },

      error: (err) => console.error(err),
    });
  }

  caricaVendite() {
    this.vista = "vendite";

    this.ordineS.getAllByVenditore(this.userId).subscribe({
      next: (res) => {
        this.ordini = res;

        this.cdr.detectChanges();
      },

      error: (err) => console.error(err),
    });
  }

  apriOrdine(idOrdine: number) {
    this.prodottiOrdineS
      .getByOrdine(idOrdine, this.userId, this.vista === "vendite")
      .subscribe({
        next: (res) => {
          this.dialog.open(ProdottiOrdineDialog, {
            width: "850px",
            data: res,
          });
        },

        error: (err) => console.error(err),
      });
  }
}

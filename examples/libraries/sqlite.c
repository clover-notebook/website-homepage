#include <stdio.h>
#include "sqlite3.h"

int main(void) {
    sqlite3 *db;
    sqlite3_open(":memory:", &db);
    sqlite3_exec(db,
        "CREATE TABLE plant(name TEXT, leaves INTEGER);"
        "INSERT INTO plant VALUES ('Oak', 200000), ('Clover', 4), ('Fern', 30);",
        NULL, NULL, NULL);

    sqlite3_stmt *plants;
    sqlite3_prepare_v2(db, "SELECT name, leaves FROM plant ORDER BY leaves",
                       -1, &plants, NULL);
    while (sqlite3_step(plants) == SQLITE_ROW)
        printf("%-8s %6d\n", sqlite3_column_text(plants, 0),
               sqlite3_column_int(plants, 1));

    sqlite3_finalize(plants);
    sqlite3_close(db);
}
